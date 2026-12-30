import type { ComponentProps, ReactNode } from "react";
import type { Severity, Size } from "../../types/index.ts";

export type ChipProps = ComponentProps<"span"> & {
  /** Text, optionally with an SVG icon. */
  children?: ReactNode;
  /** Look of the chip. Without a variant it is filled. */
  variant?: "outlined";
  severity?: Severity;
  size?: Size;
  /** Fully rounded corners. */
  rounded?: boolean;
  /** Shows a remove button and is called on a click on it. Taking the chip away is up to you. */
  onRemove?: () => void;
  /** Name of the remove button, screen readers add the text of the chip. Defaults to `"Remove"`. */
  removeLabel?: string;
};
