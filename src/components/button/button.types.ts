import type { ComponentProps, ElementType } from "react";
import type { Severity, Size } from "../../types/index.ts";

export type ButtonVariant = "outlined" | "text" | "link";

type ButtonOwnProps<T extends ElementType> = {
  /** Element or component to render, for example `"a"` or the Next.js `Link`. Defaults to `"button"`. */
  as?: T;
  /** Look of the button. Without a variant it is filled. */
  variant?: ButtonVariant;
  severity?: Severity;
  size?: Size;
  /** Adds a shadow. */
  raised?: boolean;
  /** Fully rounded corners. */
  rounded?: boolean;
  /** Square button for a single icon. Give it an `aria-label`, otherwise screen readers cannot name it. */
  iconOnly?: boolean;
  /** Added to the button's own classes. Wins if both set the same property. */
  className?: string;
};

export type ButtonProps<T extends ElementType = "button"> = ButtonOwnProps<T> &
  Omit<ComponentProps<T>, keyof ButtonOwnProps<T>>;
