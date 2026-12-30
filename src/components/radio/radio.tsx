"use client";

import { type ChangeEvent, useContext, useId } from "react";
import { Choice, choiceBox, choiceColors, choiceInput, choiceUserInvalid } from "../../utils/choice.tsx";
import { RadioGroupContext } from "../radio-group/radio-group.context.ts";
import type { RadioProps } from "./radio.types.ts";

const mark = "astra:invisible astra:absolute astra:inset-0 astra:[:checked~&]:visible";

export function Radio({
  children,
  description,
  "aria-describedby": describedBy,
  value,
  onChange,
  size,
  className,
  style,
  ...props
}: RadioProps) {
  const group = useContext(RadioGroupContext);
  const descriptionId = useId();
  const state = group?.invalid ? "invalid" : "normal";

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event);
    group?.onValueChange?.(value);
  }

  // Without a value from outside, the browser keeps the state. It also resets it with the form.
  const inGroup = group && {
    name: group.name,
    required: group.required,
    checked: group.value === undefined ? undefined : group.value === value,
    defaultChecked: group.value === undefined ? group.defaultValue === value : undefined,
  };

  return (
    <Choice
      description={description}
      descriptionId={descriptionId}
      size={size ?? group?.size}
      className={className}
      style={style}
      control={
        <span className={choiceBox}>
          <input
            {...props}
            aria-describedby={[description && descriptionId, describedBy].filter(Boolean).join(" ") || undefined}
            {...inGroup}
            type="radio"
            value={value}
            onChange={handleChange}
            className={`${choiceInput} ${choiceColors[state]} ${group?.invalid === undefined ? choiceUserInvalid : ""} astra:rounded-pill`}
          />
          {/* Drawn, because high contrast mode would remove a background. */}
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`${mark} ${group?.invalid ? "astra:text-danger-contrast" : "astra:text-primary-contrast"}`}
          >
            <circle cx={12} cy={12} r={5} />
          </svg>
        </span>
      }
    >
      {children}
    </Choice>
  );
}
