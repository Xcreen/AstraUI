import { useId } from "react";
import { controlText } from "../../utils/control-text.ts";
import { Description } from "../description/index.ts";
import { FieldError } from "../field-error/index.ts";
import type { FieldsetProps } from "./fieldset.types.ts";

const base = "astra:flex astra:min-w-0 astra:flex-col astra:items-start astra:gap-fieldset-gap";

// Groups that can be required, such as CheckboxGroup, set data-required to get the same asterisk as a Label.
const legendBase =
  "astra:mb-control-gap astra:leading-control astra:font-control " +
  "astra:[:disabled>&]:opacity-(--astra-disabled-opacity) " +
  "astra:[[data-required]>&]:after:text-danger-text astra:[[data-required]>&]:after:content-['_*'/'']";

// The browser found that no option of a required group is chosen. A Fieldset without data-required leaves that to its fields.
const legendUserInvalid = "astra:text-content-text astra:[[data-required]:has(:user-invalid)>&]:text-danger-text";

export function Fieldset({
  legend,
  description,
  error,
  invalid = error ? true : undefined,
  size,
  "aria-describedby": describedBy,
  className,
  children,
  ...props
}: FieldsetProps) {
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const legendColor = invalid ? "astra:text-danger-text" : invalid === undefined ? legendUserInvalid : "astra:text-content-text";

  return (
    <fieldset
      {...props}
      aria-describedby={[descriptionId, errorId, describedBy].filter(Boolean).join(" ") || undefined}
      className={className ? `${base} ${className}` : base}
    >
      {legend && (
        <legend className={`${legendBase} ${legendColor} ${controlText[size ?? "normal"]}`}>
          {legend}
        </legend>
      )}
      {description && (
        <Description id={descriptionId} size={size}>
          {description}
        </Description>
      )}
      {children}
      <FieldError id={errorId} size={size}>
        {error}
      </FieldError>
    </fieldset>
  );
}
