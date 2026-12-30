import type { ComponentProps, ReactNode } from "react";

/** Give it an `aria-label`, so that screen readers can name the toolbar. */
export type ToolbarProps = ComponentProps<"div"> & {
  /** Buttons, groups, fields and other tools. */
  children?: ReactNode;
  /** Added to the toolbar's own classes. Wins if both set the same property. */
  className?: string;
};
