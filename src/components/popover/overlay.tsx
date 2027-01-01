"use client";

import { type ToggleEvent, useRef } from "react";
import type { Placement } from "../../types/index.ts";
import { fade, reveal, spring } from "../../utils/open-animations.ts";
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

// Without `overlay`, a closing overlay would fall behind the page at once. Those browsers hide it without an animation.
const transition =
  "astra:transition-[opacity,translate,clip-path] astra:transition-discrete astra:duration-(--astra-overlay-duration) " +
  "astra:supports-[overlay:auto]:transition-[opacity,translate,clip-path,display,overlay]";

// shortcut: if it opens on the opposite side, these start from the wrong side, use anchored container queries once all browsers have them.
const slides: Record<Placement, string> = {
  top:
    "astra:motion-safe:starting:translate-y-(--astra-overlay-slide) astra:motion-safe:inert:translate-y-(--astra-overlay-slide)",
  bottom:
    "astra:motion-safe:starting:-translate-y-(--astra-overlay-slide) astra:motion-safe:inert:-translate-y-(--astra-overlay-slide)",
  left:
    "astra:motion-safe:starting:translate-x-(--astra-overlay-slide) astra:motion-safe:inert:translate-x-(--astra-overlay-slide)",
  right:
    "astra:motion-safe:starting:-translate-x-(--astra-overlay-slide) astra:motion-safe:inert:-translate-x-(--astra-overlay-slide)",
};

// Twice as far, otherwise the overshoot is too small to see.
const springs: Record<Placement, string> = {
  top:
    "astra:motion-safe:starting:translate-y-[calc(2*var(--astra-overlay-slide))] astra:motion-safe:inert:translate-y-[calc(2*var(--astra-overlay-slide))]",
  bottom:
    "astra:motion-safe:starting:-translate-y-[calc(2*var(--astra-overlay-slide))] astra:motion-safe:inert:-translate-y-[calc(2*var(--astra-overlay-slide))]",
  left:
    "astra:motion-safe:starting:translate-x-[calc(2*var(--astra-overlay-slide))] astra:motion-safe:inert:translate-x-[calc(2*var(--astra-overlay-slide))]",
  right:
    "astra:motion-safe:starting:-translate-x-[calc(2*var(--astra-overlay-slide))] astra:motion-safe:inert:-translate-x-[calc(2*var(--astra-overlay-slide))]",
};

const reveals: Record<Placement, string> = {
  top: "astra:motion-safe:starting:[clip-path:inset(100%_0_0_0)] astra:motion-safe:inert:[clip-path:inset(100%_0_0_0)]",
  bottom: "astra:motion-safe:starting:[clip-path:inset(0_0_100%_0)] astra:motion-safe:inert:[clip-path:inset(0_0_100%_0)]",
  left: "astra:motion-safe:starting:[clip-path:inset(0_0_0_100%)] astra:motion-safe:inert:[clip-path:inset(0_0_0_100%)]",
  right: "astra:motion-safe:starting:[clip-path:inset(0_100%_0_0)] astra:motion-safe:inert:[clip-path:inset(0_100%_0_0)]",
};

/** Box at a trigger, without padding. Every component that opens one builds on it. */
export function Overlay({
  id,
  placement = "bottom",
  animation = "fade",
  className,
  onBeforeToggle,
  ...props
}: PopoverProps) {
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
    // Otherwise Tab or the second click of a double click could still reach it while it closes.
    event.currentTarget.inert = event.newState === "closed";
  }

  const motion = {
    fade,
    slide: `${fade} ${slides[placement]}`,
    spring: `${spring} ${springs[placement]}`,
    reveal: `${reveal} ${reveals[placement]}`,
    none: null,
  }[animation];
  const classes = [base, placements[placement], motion && transition, motion, className];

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
