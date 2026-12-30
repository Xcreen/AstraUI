import type { ComponentProps, ReactNode } from "react";
import type { Severity, Size } from "../../types/index.ts";

/** All native props and the `ref` go to the badge itself, not to the element it is attached to. */
export type BadgeProps = Omit<ComponentProps<"span">, "children"> & {
  /** Count or short text. Without a value the badge is a dot. */
  value?: ReactNode;
  /** Element to attach the badge to, at its upper corner. Without one, the badge stands in the text. */
  children?: ReactNode;
  severity?: Severity;
  size?: Size;
};
