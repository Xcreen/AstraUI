import type { ComponentProps, ReactNode } from "react";
import type { Size } from "../../types/index.ts";

/**
 * One option of a `RadioGroup`. `className` and `style` go to the outer element, all other native props and the `ref`
 * to the `<input>`.
 */
export type RadioProps = Omit<ComponentProps<"input">, "type" | "size" | "value"> & {
  /** Names the option in the group's `value` and in forms. */
  value: string;
  /** Label. Without one, the radio button needs an `aria-label` or your own `<label htmlFor>`. */
  children?: ReactNode;
  /** Help text below the label. */
  description?: ReactNode;
  size?: Size;
};
