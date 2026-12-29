"use client";

import type { KeyboardEvent } from "react";
import { moveFocus } from "../../utils/move-focus.ts";
import type { ToolbarProps } from "./toolbar.types.ts";

const base =
  "astra:flex astra:flex-wrap astra:items-center astra:gap-control-gap astra:rounded-content astra:border astra:border-content-border " +
  "astra:px-control-x astra:py-control-y";

const tools = ":is(button, a[href], input, select, textarea, [tabindex]):not(:disabled, [tabindex='-1'])";

// These use the arrow keys themselves, for example to move the text cursor.
const ownArrowKeys = "input:not([type=checkbox]), select, textarea, [contenteditable]";

export function Toolbar({ onKeyDown, className, ...props }: ToolbarProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if ((event.target as Element).matches(ownArrowKeys)) return;

    // What is in the open popover of a tool does not belong to the toolbar.
    const popover = event.currentTarget.closest("[popover]");
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>(tools)].filter(
      (item) => item.checkVisibility() && item.closest("[popover]") === popover,
    );
    moveFocus(event, items);

    // From the button of an open popover, the browser goes on into the popover.
    if ((event.target as HTMLButtonElement).popoverTargetElement?.matches(":popover-open")) return;

    // The toolbar is a single stop for the Tab key: from its edge, the browser goes on to what comes after or before it.
    if (event.key === "Tab" && !event.defaultPrevented && items.includes(event.target as HTMLElement)) {
      items.at(event.shiftKey ? 0 : -1)?.focus();
    }
  }

  return (
    <div role="toolbar" {...props} onKeyDown={handleKeyDown} className={className ? `${base} ${className}` : base} />
  );
}
