import type { ComponentProps, ReactNode } from "react";
import type { Size } from "../../types/index.ts";

/** `className` and `style` go to the outer element, all other native props and the `ref` to the `<input>`. */
export type SwitchProps = Omit<ComponentProps<"input">, "type" | "size" | "role"> & {
  /** Label. Without one, the switch needs an `aria-label` or your own `<label htmlFor>`. */
  children?: ReactNode;
  /** Help text below the label. */
  description?: ReactNode;
  /** Error message below the label. Also marks the switch as wrong, unless you set `invalid` yourself. */
  error?: ReactNode;
  /** Marks the switch as wrong, with or without a message. */
  invalid?: boolean;
  /** Called with the new state. */
  onCheckedChange?: (checked: boolean) => void;
  size?: Size;
};
