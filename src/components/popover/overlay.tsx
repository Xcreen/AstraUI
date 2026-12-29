"use client";

import { type ToggleEvent, useRef } from "react";
import type { Placement } from "../../types/index.ts";
import type { PopoverProps } from "./popover.types.ts";

// The browser opens it in the top layer, so it is neither cut off by its parents nor covered by an open dialog.
// The width is limited by the window and not by the free space, otherwise it would shrink instead of flipping.
const base =
  "astra:inset-auto astra:max-w-[calc(100dvw-2*var(--astra-overlay-gap))] astra:rounded-content astra:border astra:border-content-border astra:bg-content " +
  "astra:text-control astra:leading-control astra:text-content-text astra:shadow-raised " +
  "astra:[position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]";

const placements: Record<Placement, string> = {
  top: "astra:mx-0 astra:my-(--astra-overlay-gap) astra:[position-area:block-start_span-inline-end]",
  bottom: "astra:mx-0 astra:my-(--astra-overlay-gap) astra:[position-area:block-end_span-inline-end]",
  left: "astra:mx-(--astra-overlay-gap) astra:my-0 astra:[position-area:left_span-bottom]",
  right: "astra:mx-(--astra-overlay-gap) astra:my-0 astra:[position-area:right_span-bottom]",
};

/** Box at a trigger, without padding. Every component that opens one builds on it. */
export function Overlay({ id, placement = "bottom", className, onBeforeToggle, ...props }: PopoverProps) {
  const triggerRef = useRef<HTMLElement>(null);

  function handleBeforeToggle(event: ToggleEvent<HTMLDivElement>) {
    onBeforeToggle?.(event);
    // React also calls this for an overlay inside this one.
    if (event.target !== event.currentTarget) return;

    const { activeElement } = document;
    if (event.newState === "open") {
      const trigger = `[popovertarget="${id}"]`;
      triggerRef.current = activeElement?.closest<HTMLElement>(trigger) ?? document.querySelector<HTMLElement>(trigger);
    } else if (event.currentTarget.contains(activeElement)) {
      // Browsers only return the focus for the outermost overlay, and Safari does not focus a clicked button at all.
      triggerRef.current?.focus();
    }
  }

  const classes = [base, placements[placement], className];

  return (
    <div
      popover="auto"
      {...props}
      id={id}
      onBeforeToggle={handleBeforeToggle}
      className={classes.filter(Boolean).join(" ")}
    />
  );
}
