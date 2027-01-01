"use client";

import { useId } from "react";
import { AccordionContext } from "./accordion.context.ts";
import type { AccordionProps } from "./accordion.types.ts";

// Only the outer corners stay round, and the border between two sections becomes one line.
const base =
  "astra:[&>:not(:first-child)]:rounded-t-none astra:[&>:not(:first-child)]:border-t-0 astra:[&>:not(:last-child)]:rounded-b-none";

export function Accordion({ multiple, animation, className, ...props }: AccordionProps) {
  const name = useId();

  return (
    <AccordionContext value={{ name: multiple ? undefined : name, animation }}>
      <div {...props} className={className ? `${base} ${className}` : base} />
    </AccordionContext>
  );
}
