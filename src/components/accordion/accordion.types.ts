import type { ComponentProps, ReactNode } from "react";

export type AccordionProps = ComponentProps<"div"> & {
  /** Allows several open sections at once. Without it, opening a section closes the other one. */
  multiple?: boolean;
  /** One `Disclosure` per section. */
  children?: ReactNode;
  /** Added to the accordion's own classes. Wins if both set the same property. */
  className?: string;
};
