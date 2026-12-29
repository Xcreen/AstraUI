import type { ReactNode } from "react";
import type { InputProps } from "../input/index.ts";

/** `className` and `style` go to the outer element, all other props and the `ref` to the `Input`. */
export type TextFieldProps = InputProps & {
  /** Name of the field above the input. Without one, the field needs an `aria-label`. */
  label?: ReactNode;
  /** Help text below the input. */
  description?: ReactNode;
  /** Error message below the input. Also marks the input as wrong, unless you set `invalid` yourself. */
  error?: ReactNode;
};
