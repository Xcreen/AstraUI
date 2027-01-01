"use client";

import { type ChangeEvent, useContext, useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import { Choice, choiceBox, choiceColors, choiceInput, choiceUserInvalid } from "../../utils/choice.tsx";
import { CheckboxGroupContext } from "../checkbox-group/checkbox-group.context.ts";
import type { CheckboxProps } from "./checkbox.types.ts";

// Centered and only as large as the icon, so that drawing it does not start with the empty space around it.
const mark = "astra:absolute astra:inset-0 astra:m-auto astra:flex astra:size-fit astra:[&>svg]:size-control-icon";

const hidden = "astra:[clip-path:inset(0_100%_0_0)]";

// Uncovers the mark from left to right, as if drawn by hand. Unchecking hides it at once.
const draw =
  "astra:[:checked~&]:[clip-path:inset(0)] " +
  "astra:motion-safe:[:checked~&]:transition-[clip-path] astra:motion-safe:[:checked~&]:duration-(--astra-checkmark-duration)";

const colors = {
  normal: {
    input:
      "astra:indeterminate:border-primary astra:indeterminate:bg-primary " +
      "astra:enabled:indeterminate:hover:border-primary-hover astra:enabled:indeterminate:hover:bg-primary-hover",
    mark: "astra:text-primary-contrast",
  },
  invalid: {
    input: "astra:indeterminate:bg-danger astra:enabled:indeterminate:hover:bg-danger-hover",
    mark: "astra:text-danger-contrast",
  },
};

function Mark({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Checkbox({
  children,
  description,
  error,
  "aria-describedby": describedBy,
  onChange,
  onCheckedChange,
  value,
  checked,
  name,
  required,
  indeterminate = false,
  invalid: ownInvalid,
  size: ownSize,
  rounded,
  icon,
  className,
  style,
  ref,
  ...props
}: CheckboxProps) {
  const group = useContext(CheckboxGroupContext);
  const inSelection = group && value !== undefined;
  const invalid = ownInvalid ?? (error ? true : group?.invalid);
  const size = ownSize ?? group?.size;
  const inputRef = useRef<HTMLInputElement>(null);
  const descriptionId = useId();
  const errorId = useId();
  const state = invalid ? "invalid" : "normal";

  useImperativeHandle(ref, () => inputRef.current!, []);

  // HTML has no attribute for this state, it can only be set on the element.
  useLayoutEffect(() => {
    inputRef.current!.indeterminate = indeterminate;
  }, [indeterminate]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    // The browser ends the state on every click, but here the prop decides.
    event.currentTarget.indeterminate = indeterminate;
    onChange?.(event);
    if (inSelection) group.toggle(String(value));
    onCheckedChange?.(event.currentTarget.checked);
  }

  return (
    <Choice
      description={description}
      descriptionId={descriptionId}
      error={error}
      errorId={errorId}
      size={size}
      className={className}
      style={style}
      control={
        <span className={choiceBox}>
          <input
            aria-invalid={invalid}
            {...props}
            aria-describedby={[description && descriptionId, error && errorId, describedBy].filter(Boolean).join(" ") || undefined}
            // The group decides which checkboxes are checked. A default of their own would only cause a warning.
            {...(inSelection && { defaultChecked: undefined })}
            value={value}
            checked={inSelection ? group.selected.includes(String(value)) : checked}
            name={name ?? (inSelection ? group.name : undefined)}
            required={required ?? (inSelection ? group.required : undefined)}
            ref={inputRef}
            type="checkbox"
            onChange={handleChange}
            className={`${choiceInput} ${choiceColors[state]} ${colors[state].input} ${invalid === undefined ? choiceUserInvalid : ""} ${rounded ? "astra:rounded-pill" : "astra:rounded-control"}`}
          />
          {indeterminate && (
            <span aria-hidden className={`${mark} ${colors[state].mark}`}>
              <Mark path="M6 12h12" />
            </span>
          )}
          {/* In the page even while indeterminate, so that the change from there to checked is animated too. */}
          <span aria-hidden className={`${mark} ${hidden} ${indeterminate ? "" : draw} ${colors[state].mark}`}>
            {icon ?? <Mark path="m5 13 4 4L19 7" />}
          </span>
        </span>
      }
    >
      {children}
    </Choice>
  );
}
