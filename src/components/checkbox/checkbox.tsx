"use client";

import { type ChangeEvent, useContext, useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import { CheckboxGroupContext } from "../checkbox-group/checkbox-group.context.ts";
import type { CheckboxProps } from "./checkbox.types.ts";

const base =
  "astra:inline-flex astra:flex-col astra:leading-control astra:has-disabled:opacity-(--astra-disabled-opacity)";

const sizes = {
  small: "astra:text-control-sm",
  normal: "astra:text-control",
  large: "astra:text-control-lg",
};

const label =
  "astra:flex astra:cursor-pointer astra:items-start astra:gap-control-gap astra:font-control astra:has-disabled:cursor-default";

// As high as one line of the label, so that the box is centered on its first line.
const box = "astra:relative astra:size-[1lh] astra:shrink-0";

const input =
  "astra:block astra:size-full astra:cursor-[inherit] astra:appearance-none astra:border astra:transition-colors " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring";

const mark =
  "astra:invisible astra:absolute astra:inset-0 astra:flex astra:items-center astra:justify-center " +
  "astra:[:checked~&]:visible astra:[:indeterminate~&]:visible astra:[&>svg]:size-control-icon";

const colors = {
  normal: {
    input:
      "astra:border-content-muted astra:enabled:hover:border-content-text " +
      "astra:checked:border-primary astra:checked:bg-primary astra:enabled:checked:hover:border-primary-hover astra:enabled:checked:hover:bg-primary-hover " +
      "astra:indeterminate:border-primary astra:indeterminate:bg-primary astra:enabled:indeterminate:hover:border-primary-hover astra:enabled:indeterminate:hover:bg-primary-hover",
    mark: "astra:text-primary-contrast",
    description: "astra:text-content-muted",
  },
  invalid: {
    input:
      "astra:border-danger-text astra:checked:bg-danger astra:enabled:checked:hover:bg-danger-hover " +
      "astra:indeterminate:bg-danger astra:enabled:indeterminate:hover:bg-danger-hover",
    mark: "astra:text-danger-contrast",
    description: "astra:text-danger-text",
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
  const invalid = ownInvalid ?? group?.invalid;
  const size = ownSize ?? group?.size;
  const inputRef = useRef<HTMLInputElement>(null);
  const descriptionId = useId();
  const color = colors[invalid ? "invalid" : "normal"];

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
    <div className={[base, sizes[size ?? "normal"], className].filter(Boolean).join(" ")} style={style}>
      <label className={label}>
        <span className={box}>
          <input
            aria-invalid={invalid}
            aria-describedby={description ? descriptionId : undefined}
            {...props}
            // The group decides which checkboxes are checked. A default of their own would only cause a warning.
            {...(inSelection && { defaultChecked: undefined })}
            value={value}
            checked={inSelection ? group.selected.includes(String(value)) : checked}
            name={name ?? (inSelection ? group.name : undefined)}
            required={required ?? (inSelection ? group.required : undefined)}
            ref={inputRef}
            type="checkbox"
            onChange={handleChange}
            className={`${input} ${color.input} ${rounded ? "astra:rounded-pill" : "astra:rounded-control"}`}
          />
          <span aria-hidden className={`${mark} ${color.mark}`}>
            {indeterminate ? <Mark path="M6 12h12" /> : (icon ?? <Mark path="m5 13 4 4L19 7" />)}
          </span>
        </span>
        {/* In one element, so that a link in the text does not become a flex item of its own. */}
        {children && <span>{children}</span>}
      </label>
      {description && (
        <div id={descriptionId} className={`astra:ps-[calc(1lh+var(--astra-control-gap))] ${color.description}`}>
          {description}
        </div>
      )}
    </div>
  );
}
