"use client";

import { type ChangeEvent, useId } from "react";
import { Choice, choiceColors, choiceInput, choiceUserInvalid } from "../../utils/choice.tsx";
import type { SwitchProps } from "./switch.types.ts";

const track = "astra:relative astra:h-[1lh] astra:w-[1.75lh] astra:shrink-0";

// As far as the track is wider than the thumb. The logical property also moves it the right way in RTL languages.
const thumb =
  "astra:absolute astra:inset-y-0 astra:start-0 astra:size-[1lh] astra:text-content-muted " +
  "astra:transition-[inset-inline-start,color] astra:motion-reduce:transition-none " +
  "astra:[:checked~&]:start-[0.75lh]";

export function Switch({
  children,
  description,
  error,
  invalid = error ? true : undefined,
  "aria-describedby": describedBy,
  onChange,
  onCheckedChange,
  size,
  className,
  style,
  ...props
}: SwitchProps) {
  const descriptionId = useId();
  const errorId = useId();

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event);
    onCheckedChange?.(event.currentTarget.checked);
  }

  return (
    <Choice
      description={description}
      descriptionId={descriptionId}
      error={error}
      errorId={errorId}
      indent="astra:ps-[calc(1.75lh+var(--astra-control-gap))]"
      size={size}
      className={className}
      style={style}
      control={
        <span className={track}>
          <input
            aria-invalid={invalid}
            {...props}
            aria-describedby={[description && descriptionId, error && errorId, describedBy].filter(Boolean).join(" ") || undefined}
            type="checkbox"
            role="switch"
            onChange={handleChange}
            className={`${choiceInput} ${choiceColors[invalid ? "invalid" : "normal"]} ${invalid === undefined ? choiceUserInvalid : ""} astra:rounded-pill`}
          />
          {/* Drawn, because high contrast mode would remove a background. */}
          <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={`${thumb} ${invalid ? "astra:[:checked~&]:text-danger-contrast" : "astra:[:checked~&]:text-primary-contrast"}`}>
            <circle cx={12} cy={12} r={8} />
          </svg>
        </span>
      }
    >
      {children}
    </Choice>
  );
}
