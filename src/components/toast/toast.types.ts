import type { ComponentProps, ReactNode } from "react";
import type { Severity } from "../../types/index.ts";

export type ToastOptions = {
  title: ReactNode;
  /** More text or your own elements below the title. */
  description?: ReactNode;
  /** An element next to the text, for example an "Undo" button. */
  action?: ReactNode;
  /** `"filled"` uses the color of the severity as the background. Without a variant, only the icon and title have it. */
  variant?: "filled";
  severity?: Severity;
  /** Milliseconds until it hides itself. With `Infinity` it stays until the user closes it. Defaults to that of the `Toaster`. */
  duration?: number;
};

export type ToasterPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

/** All other native props go to the `<section>` around the messages. */
export type ToasterProps = Omit<ComponentProps<"section">, "children" | "popover" | "ref"> & {
  /** Where on the screen the messages appear. Defaults to `"bottom-right"`. */
  position?: ToasterPosition;
  /** Milliseconds until a message without its own `duration` hides itself. Defaults to `5000`. */
  duration?: number;
  /** Name of the area for screen readers. Defaults to `"Notifications"`. */
  "aria-label"?: string;
  /** Name of the close buttons for screen readers. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Added to the area's own classes, for example to change its width. Wins if both set the same property. */
  className?: string;
};
