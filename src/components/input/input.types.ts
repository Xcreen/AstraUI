import type { ComponentProps } from "react";
import type { Size } from "../../types/index.ts";

/**
 * Takes all native props of `<input>` and the `ref`, except for the native `size`: set the width with `className`.
 * Give it a `Label` or an `aria-label`, a placeholder does not replace them.
 */
export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  /** Look of the input. Without a variant it has the background of the page. */
  variant?: "filled";
  size?: Size;
  /** Marks the input as wrong. */
  invalid?: boolean;
  /** Takes the full width of the container. */
  fluid?: boolean;
};
