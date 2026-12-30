import { type ElementType, useId } from "react";
import { Description } from "../description/index.ts";
import { FieldError } from "../field-error/index.ts";
import { Input } from "../input/index.ts";
import { Label } from "../label/index.ts";
import type { TextFieldProps } from "./text-field.types.ts";

const base = "astra:inline-flex astra:max-w-full astra:flex-col astra:gap-field-gap";

// A long text wraps at the width of the input instead of widening it.
const text = "astra:w-0 astra:min-w-full";

export function TextField<T extends Exclude<ElementType, string> = typeof Input>({
  as,
  label,
  description,
  error,
  invalid = error ? true : undefined,
  id,
  "aria-describedby": describedBy,
  size,
  fluid,
  className,
  style,
  ...props
}: TextFieldProps<T>) {
  const Control: ElementType = as ?? Input;
  const ownId = useId();
  const inputId = id ?? ownId;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={[base, fluid && "astra:w-full", className].filter(Boolean).join(" ")} style={style}>
      {/* Directly before the input, so that the label can follow its state. */}
      {label && (
        <Label htmlFor={inputId} size={size}>
          {label}
        </Label>
      )}
      <Control
        {...props}
        id={inputId}
        size={size}
        invalid={invalid}
        aria-describedby={[descriptionId, errorId, describedBy].filter(Boolean).join(" ") || undefined}
      />
      {description && (
        <Description id={descriptionId} size={size} className={text}>
          {description}
        </Description>
      )}
      <FieldError id={errorId} size={size} className={text}>
        {error}
      </FieldError>
    </div>
  );
}
