import type { ComponentProps, ReactNode } from "react";
import type { Size } from "../../types/index.ts";

/** `className` and `style` go to the outer element, all other native props and the `ref` to the `<input>`. */
export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  /** Sent with forms. In a `CheckboxGroup` it also names the checkbox in the group's `value`. */
  value?: ComponentProps<"input">["value"];
  /** Label. Without one, the checkbox needs an `aria-label` or your own `<label htmlFor>`. */
  children?: ReactNode;
  /** Help text below the label. With `invalid` it has the error color, so it can also say what is wrong. */
  description?: ReactNode;
  /** Called with the new state. */
  onCheckedChange?: (checked: boolean) => void;
  /** Shows a dash instead of the check mark, for example for "Select all" when only some are selected. */
  indeterminate?: boolean;
  /** Marks the checkbox as wrong. */
  invalid?: boolean;
  size?: Size;
  /** Round box. */
  rounded?: boolean;
  /** SVG icon to show in place of the check mark. */
  icon?: ReactNode;
};
