import type { ReactNode } from "react";
import type { InputProps } from "../input/index.ts";

/** `className` and `style` go to the outer element, all other props and the `ref` to the `Input`. */
export type InputGroupProps = InputProps & {
  /** Text, SVG icon or `Button` joined to the start of the input. */
  before?: ReactNode;
  /** Text, SVG icon or `Button` joined to the end of the input. */
  after?: ReactNode;
};
