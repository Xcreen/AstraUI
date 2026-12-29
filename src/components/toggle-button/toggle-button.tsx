"use client";

import { type MouseEvent, useContext, useState } from "react";
import { Button } from "../button/index.ts";
import { ToggleButtonGroupContext } from "../toggle-button-group/toggle-button-group.context.ts";
import type { ToggleButtonProps } from "./toggle-button.types.ts";

// High contrast mode replaces all colors, so without system colors of its own a pressed button would look like any other.
const base =
  "astra:forced-colors:aria-pressed:forced-color-adjust-none astra:forced-colors:aria-pressed:bg-[Highlight] " +
  "astra:forced-colors:aria-pressed:text-[HighlightText] astra:forced-colors:aria-pressed:outline-[Highlight]";

export function ToggleButton({
  pressed,
  defaultPressed = false,
  onPressedChange,
  value,
  variant,
  size,
  raised,
  rounded,
  disabled,
  className,
  onClick,
  ...props
}: ToggleButtonProps) {
  const group = useContext(ToggleButtonGroupContext);
  const [ownPressed, setOwnPressed] = useState(defaultPressed);
  const inSelection = group && value !== undefined;
  const isPressed = inSelection ? group.selected.includes(value) : (pressed ?? ownPressed);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (inSelection) return group.toggle(value);
    setOwnPressed(!isPressed);
    onPressedChange?.(!isPressed);
  }

  return (
    <Button
      {...props}
      value={value}
      variant={isPressed ? undefined : (variant ?? group?.variant)}
      severity={isPressed ? undefined : "secondary"}
      size={size ?? group?.size}
      raised={raised ?? group?.raised}
      rounded={rounded ?? group?.rounded}
      disabled={disabled ?? group?.disabled}
      aria-pressed={isPressed}
      onClick={handleClick}
      className={className ? `${base} ${className}` : base}
    />
  );
}
