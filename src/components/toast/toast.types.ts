import type { ComponentProps, ReactNode } from "react";
import type { Severity } from "../../types/index.ts";

export type ToastOptions = {
  title: ReactNode;
  /** More text or your own elements below the title. */
  description?: ReactNode;
  severity?: Severity;
  /** Milliseconds until it hides itself, 5000 by default. With `Infinity` it stays until the user closes it. */
  duration?: number;
};

/** All other native props go to the `<section>` around the messages. */
export type ToasterProps = Omit<ComponentProps<"section">, "children" | "popover" | "ref"> & {
  /** Name of the area for screen readers. Defaults to `"Notifications"`. */
  "aria-label"?: string;
  /** Name of the close buttons for screen readers. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Added to the area's own classes, for example to move it. Wins if both set the same property. */
  className?: string;
};
