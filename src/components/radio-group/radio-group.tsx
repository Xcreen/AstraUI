"use client";

import { useId } from "react";
import { Fieldset } from "../fieldset/index.ts";
import { RadioGroupContext } from "./radio-group.context.ts";
import type { RadioGroupProps } from "./radio-group.types.ts";

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  size,
  error,
  invalid = error ? true : undefined,
  ...props
}: RadioGroupProps) {
  const ownName = useId();

  return (
    <RadioGroupContext
      value={{ value, defaultValue, onValueChange, name: name ?? ownName, required, invalid, size }}
    >
      <Fieldset
        {...props}
        role="radiogroup"
        aria-required={required}
        aria-invalid={invalid}
        data-required={required || undefined}
        size={size}
        error={error}
        invalid={invalid}
      />
    </RadioGroupContext>
  );
}
