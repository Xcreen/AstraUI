import { useId } from "react";
import { Description } from "../description/index.ts";
import { FieldError } from "../field-error/index.ts";
import type { FieldsetProps } from "./fieldset.types.ts";

const base = "astra:flex astra:min-w-0 astra:flex-col astra:items-start astra:gap-fieldset-gap";

// Groups that can be required, such as CheckboxGroup, set data-required to get the same asterisk as a Label.
const legendBase =
  "astra:mb-control-gap astra:text-control astra:leading-control astra:font-control " +
  "astra:[:disabled>&]:opacity-(--astra-disabled-opacity) " +
  "astra:[[data-required]>&]:after:text-danger-text astra:[[data-required]>&]:after:content-['_*'/'']";

export function Fieldset({
  legend,
  description,
  error,
  invalid = Boolean(error),
  "aria-describedby": describedBy,
  className,
  children,
  ...props
}: FieldsetProps) {
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <fieldset
      {...props}
      aria-describedby={[descriptionId, errorId, describedBy].filter(Boolean).join(" ") || undefined}
      className={className ? `${base} ${className}` : base}
    >
      {legend && (
        <legend className={`${legendBase} ${invalid ? "astra:text-danger-text" : "astra:text-content-text"}`}>
          {legend}
        </legend>
      )}
      {description && <Description id={descriptionId}>{description}</Description>}
      {children}
      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}
