"use client";

import { useState } from "react";
import { ButtonGroup } from "../button-group/index.ts";
import { ToggleButtonGroupContext } from "./toggle-button-group.context.ts";
import type { ToggleButtonGroupProps } from "./toggle-button-group.types.ts";

export function ToggleButtonGroup({
  multiple,
  value,
  defaultValue,
  onValueChange,
  allowEmpty = true,
  variant,
  size,
  raised,
  rounded,
  disabled,
  ...props
}: ToggleButtonGroupProps) {
  const [ownValue, setOwnValue] = useState(defaultValue);
  // One value, several or none: always a list from here on.
  const selected = [(value === undefined ? ownValue : value) ?? []].flat();

  function toggle(item: string) {
    const others = multiple ? selected.filter((other) => other !== item) : [];
    const next = selected.includes(item) ? others : [...others, item];
    if (!allowEmpty && next.length === 0) return;

    setOwnValue(next);
    if (multiple) onValueChange?.(next);
    else onValueChange?.(next[0] ?? null);
  }

  return (
    // Context instead of cloning: children from a Server Component arrive here without a type to recognize them by.
    <ToggleButtonGroupContext value={{ selected, toggle, variant, size, raised, rounded, disabled }}>
      <ButtonGroup {...props} />
    </ToggleButtonGroupContext>
  );
}
