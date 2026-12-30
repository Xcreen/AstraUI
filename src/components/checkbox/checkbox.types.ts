import type { ComponentProps, ReactNode } from "react";
import type { Size } from "../../types/index.ts";

/** `className` and `style` go to the outer element, all other native props and the `ref` to the `<input>`. */
export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  /** Sent with forms. In a `CheckboxGroup` it also names the checkbox in the group's `value`. */
  value?: ComponentProps<"input">["value"];
  /** Label. Without one, the checkbox needs an `aria-label` or your own `<label htmlFor>`. */
  children?: ReactNode;
  /** Help text below the label. */
  description?: ReactNode;
  /** Error message below the label. Also marks the checkbox as wrong, unless you set `invalid` yourself. */
  error?: ReactNode;
  /** Called with the new state. */
  onCheckedChange?: (checked: boolean) => void;
  /** Shows a dash instead of the check mark, for example for "Select all" when only some are selected. */
  indeterminate?: boolean;
  /** Marks the checkbox as wrong, with or without a message. */
  invalid?: boolean;
  size?: Size;
  /** Round box. */
  rounded?: boolean;
  /** SVG icon to show in place of the check mark. */
  icon?: ReactNode;
};
