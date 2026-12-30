"use client";

import { useImperativeHandle, useRef, useState } from "react";
import { useFormReset } from "../../hooks/use-form-reset.ts";
import { Fieldset } from "../fieldset/index.ts";
import { CheckboxGroupContext } from "./checkbox-group.context.ts";
import type { CheckboxGroupProps } from "./checkbox-group.types.ts";

export function CheckboxGroup({
  value,
  defaultValue = [],
  onValueChange,
  name,
  size,
  required = false,
  error,
  invalid = error ? true : undefined,
  ref,
  ...props
}: CheckboxGroupProps) {
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const [initialValue] = useState(defaultValue);
  const [ownValue, setOwnValue] = useState(initialValue);
  const selected = value ?? ownValue;

  useImperativeHandle(ref, () => fieldsetRef.current!, []);

  useFormReset(fieldsetRef, () => setOwnValue(initialValue));

  function toggle(item: string) {
    const next = selected.includes(item) ? selected.filter((other) => other !== item) : [...selected, item];
    if (value === undefined) setOwnValue(next);
    onValueChange?.(next);
  }

  return (
    // HTML can only require a single checkbox. So all of them are required, until one is checked.
    <CheckboxGroupContext
      value={{ selected, toggle, name, size, invalid, required: required && selected.length === 0 }}
    >
      <Fieldset {...props} ref={fieldsetRef} size={size} error={error} invalid={invalid} data-required={required || undefined} />
    </CheckboxGroupContext>
  );
}
