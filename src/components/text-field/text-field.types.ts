import type { ComponentProps, CSSProperties, ElementType, ReactNode } from "react";
import type { Size } from "../../types/index.ts";
import type { Input } from "../input/index.ts";

type TextFieldOwnProps<T> = {
  /** Component to use as the input, for example `TextArea`, `InputGroup` or `Select`. Defaults to `Input`. */
  as?: T;
  /** Name of the field above the input. Without one, the field needs an `aria-label`. */
  label?: ReactNode;
  /** Help text below the input. */
  description?: ReactNode;
  /** Error message below the input. Also marks the input as wrong, unless you set `invalid` yourself. */
  error?: ReactNode;
  /** Marks the input as wrong, with or without a message. */
  invalid?: boolean;
  /** Size of the input and all texts around it. */
  size?: Size;
  /** Takes the full width of the container. */
  fluid?: boolean;
  id?: string;
  "aria-describedby"?: string;
  className?: string;
  style?: CSSProperties;
};

/** `Omit` for every member of a union, so that a `Select` can still tell one value from several. */
type OmitEach<Props, Key extends PropertyKey> = Props extends unknown ? Omit<Props, Key> : never;

/** `className` and `style` go to the outer element, all other props and the `ref` to the input. */
export type TextFieldProps<T extends Exclude<ElementType, string> = typeof Input> = TextFieldOwnProps<T> &
  OmitEach<ComponentProps<T>, keyof TextFieldOwnProps<T>>;
