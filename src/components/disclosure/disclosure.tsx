"use client";

import { type MouseEvent, type ToggleEvent, useContext, useState } from "react";
import { AccordionContext } from "../accordion/accordion.context.ts";
import type { DisclosureProps } from "./disclosure.types.ts";

const base = "astra:rounded-content astra:border astra:border-content-border astra:text-body-sm";

// The focus ring sits inside, so that neighbors and scroll containers cannot cover it.
const summary =
  "astra:flex astra:cursor-pointer astra:list-none astra:items-center astra:justify-between astra:gap-control-gap astra:rounded-[inherit] " +
  "astra:px-control-x-lg astra:py-control-y-lg astra:font-control astra:transition-colors astra:hover:bg-content-hover " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:-outline-offset-(--astra-focus-ring-width) astra:focus-visible:outline-focus-ring " +
  "astra:[&::-webkit-details-marker]:hidden astra:[[open]>&]:rounded-b-none";

const chevron =
  "astra:size-control-icon astra:shrink-0 astra:transition-transform astra:motion-reduce:transition-none astra:[[open]>summary>&]:rotate-180";

// The height grows with the grid row, because browsers can animate that without knowing how high the content is.
// Clipped only while it moves, so that the content can stick out of an open section. `content-visibility` keeps it visible
// until it is closed. Browsers that cannot animate that close it at once.
const transition =
  "astra:details-content:grid astra:details-content:grid-cols-1 astra:details-content:grid-rows-[0fr] astra:open:details-content:grid-rows-[1fr] " +
  "astra:not-open:details-content:overflow-hidden astra:details-content:transition-discrete astra:details-content:duration-(--astra-disclosure-duration) " +
  "astra:motion-safe:details-content:transition-[grid-template-rows,opacity,translate,content-visibility] " +
  "astra:motion-safe:open:details-content:transition-[grid-template-rows,opacity,translate,content-visibility,overflow] " +
  "astra:motion-reduce:details-content:transition-none astra:motion-reduce:open:details-content:transition-opacity";

// The same curve in both directions. In an accordion, one section then grows exactly as fast as the other one shrinks.
const ease = "astra:details-content:ease-[ease] astra:motion-safe:open:details-content:ease-[ease,ease,ease,ease,step-end]";
const fade = "astra:not-open:details-content:opacity-0";
// For what stays visible while it moves. With reduced motion it does not move, so it fades.
const reducedFade = "astra:motion-reduce:not-open:details-content:opacity-0";

const animations = {
  fade: `${ease} ${fade}`,
  // At the lower edge, the content comes out from under the title. On its way, the row is smaller than the space it is in.
  slide: `${ease} ${reducedFade} astra:details-content:content-end astra:details-content:items-end`,
  // Overshoots only while opening. The height cannot, so the content moves.
  spring:
    `${fade} astra:motion-safe:open:details-content:duration-(--astra-spring-duration) ` +
    "astra:motion-safe:open:details-content:ease-[var(--astra-spring-easing),var(--astra-spring-easing),var(--astra-spring-easing),ease,step-end] " +
    "astra:motion-safe:not-open:details-content:-translate-y-[calc(2*var(--astra-overlay-slide))]",
  reveal: `${ease} ${reducedFade}`,
  none: null,
};

export function Disclosure({
  title,
  open,
  defaultOpen = false,
  onOpenChange,
  onToggle,
  animation,
  className,
  children,
  ...props
}: DisclosureProps) {
  const accordion = useContext(AccordionContext);
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const isOpen = open ?? ownOpen;

  function change(next: boolean) {
    if (next === isOpen) return;
    setOwnOpen(next);
    onOpenChange?.(next);
  }

  function handleClick(event: MouseEvent) {
    // With `open`, the parent decides, so the browser must not open the section by itself.
    if (open === undefined) return;
    event.preventDefault();
    change(!open);
  }

  // Also reports what the browser opens or closes without a click, for example to show a match of the page search.
  function handleToggle(event: ToggleEvent<HTMLDetailsElement>) {
    onToggle?.(event);
    change(event.currentTarget.open);
  }

  const motion = animations[animation ?? accordion.animation ?? "reveal"];
  const classes = [base, motion && transition, motion, className];

  return (
    <details
      name={accordion.name}
      {...props}
      open={isOpen}
      onToggle={handleToggle}
      className={classes.filter(Boolean).join(" ")}
    >
      <summary onClick={handleClick} className={summary}>
        {/* In one element, so that a link or icon in the title does not become a flex item of its own. */}
        <span>{title}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden className={chevron}>
          <path d="m5 9 7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      {/* Without the padding, because the row could not get smaller than that. */}
      <div className="astra:min-h-0">
        <div className="astra:px-control-x-lg astra:py-control-y-lg">
          {/* A section inside the content is not part of the accordion. With the same name, it would close this one. */}
          <AccordionContext value={{}}>{children}</AccordionContext>
        </div>
      </div>
    </details>
  );
}
