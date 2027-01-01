import type { ComponentProps, ReactNode } from "react";
import type { Severity } from "../../types/index.ts";

/** Takes all native props of `<div>` and the `ref`. */
export type AlertProps = ComponentProps<"div"> & {
  /**
   * Sets the color and the icon. Screen readers announce `warn` and `danger` immediately (`role="alert"`) and
   * everything else when they are idle (`role="status"`). Set `role` to change that.
   */
  severity?: Severity;
  /** SVG icon to show in place of the severity's own, `null` for none. Screen readers skip it. */
  icon?: ReactNode;
  /** Shows a close button that hides the alert. */
  closable?: boolean;
  /** Called after a click on the close button, for example to move the focus. */
  onClose?: () => void;
  /** Name of the close button for screen readers. Defaults to `"Close"`. */
  closeLabel?: string;
};
