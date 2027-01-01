"use client";

import { useState } from "react";
import { ButtonGroup } from "../button-group/index.ts";
import { ToggleButtonGroupContext } from "./toggle-button-group.context.ts";
import type { ToggleButtonGroupProps } from "./toggle-button-group.types.ts";

// Where a pressed button meets one that is not, the change of color is enough. A tooltip can stand between the two.
const base =
  "astra:[&>[aria-pressed=true]:has(+[aria-pressed=false],+[popover]+[aria-pressed=false])]:after:hidden " +
  "astra:[&>[aria-pressed=false]:has(+[aria-pressed=true],+[popover]+[aria-pressed=true])]:after:hidden";

// A pressed button is filled and has no border of its own, which would leave a gap in the group's frame.
const outlined = "astra:[&>[aria-pressed=true]]:border-current/50";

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
  className,
  ...props
}: ToggleButtonGroupProps) {
  const [ownValue, setOwnValue] = useState(defaultValue);
  // When the mode changes, discard extra selections so they cannot return on the next switch.
  if (!multiple && Array.isArray(ownValue)) {
    setOwnValue(ownValue[0] ?? null);
  }

  // One value, several or none: always a list from here on.
  const selected = [(value === undefined ? ownValue : value) ?? []].flat();

  function toggle(item: string) {
    const others = multiple ? selected.filter((other) => other !== item) : [];
    const next = selected.includes(item) ? others : [...others, item];
    if (!allowEmpty && next.length === 0) return;

    if (value === undefined) setOwnValue(multiple ? next : (next[0] ?? null));
    if (multiple) onValueChange?.(next);
    else onValueChange?.(next[0] ?? null);
  }

  const classes = [base, variant === "outlined" && outlined, className];

  return (
    // Context instead of cloning: children from a Server Component arrive here without a type to recognize them by.
    <ToggleButtonGroupContext value={{ selected, toggle, variant, size, raised, rounded, disabled }}>
      <ButtonGroup {...props} className={classes.filter(Boolean).join(" ")} />
    </ToggleButtonGroupContext>
  );
}
