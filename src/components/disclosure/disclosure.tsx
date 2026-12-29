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

export function Disclosure({
  title,
  open,
  defaultOpen = false,
  onOpenChange,
  onToggle,
  className,
  children,
  ...props
}: DisclosureProps) {
  const name = useContext(AccordionContext);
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

  return (
    <details
      name={name}
      {...props}
      open={isOpen}
      onToggle={handleToggle}
      className={className ? `${base} ${className}` : base}
    >
      <summary onClick={handleClick} className={summary}>
        {/* In one element, so that a link or icon in the title does not become a flex item of its own. */}
        <span>{title}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden className={chevron}>
          <path d="m5 9 7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="astra:px-control-x-lg astra:py-control-y-lg">
        {/* A section inside the content is not part of the accordion. With the same name, it would close this one. */}
        <AccordionContext value={undefined}>{children}</AccordionContext>
      </div>
    </details>
  );
}
