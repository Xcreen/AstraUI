import type { ComponentProps, ReactNode } from "react";
import type { OpenAnimation } from "../../types/index.ts";

export type AccordionProps = ComponentProps<"div"> & {
  /** Allows several open sections at once. Without it, opening a section closes the other one. */
  multiple?: boolean;
  /** How its sections open and close, unless a section has its own `animation`. Defaults to `"reveal"`. */
  animation?: OpenAnimation;
  /** One `Disclosure` per section. */
  children?: ReactNode;
  /** Added to the accordion's own classes. Wins if both set the same property. */
  className?: string;
};
