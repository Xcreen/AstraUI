import type { KeyboardEvent } from "react";

/**
 * Moves the focus between the items with the left and right arrow keys, Home and End. After the last item it goes on
 * with the first. Returns the newly focused item, or nothing if the key does something else.
 */
export function moveFocus(event: KeyboardEvent<HTMLElement>, items: HTMLElement[]) {
  // With a modifier the key belongs to the browser, for example Alt+Left to go back.
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const current = items.indexOf(document.activeElement as HTMLElement);
  if (current === -1) return;

  const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
  const targets: Record<string, number> = {
    ArrowRight: current + forward,
    ArrowLeft: current - forward,
    Home: 0,
    End: -1,
  };
  const target = targets[event.key];
  if (target === undefined) return;

  event.preventDefault();
  const next = items.at(target % items.length);
  next?.focus();
  return next;
}
