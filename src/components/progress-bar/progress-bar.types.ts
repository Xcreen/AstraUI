import type { ComponentProps } from "react";
import type { Severity, Size } from "../../types/index.ts";

/** Takes all native props of `<progress>` and the `ref`. Give it a `Label` or an `aria-label`. */
export type ProgressBarProps = Omit<ComponentProps<"progress">, "value" | "max" | "children"> & {
  /** Progress from 0 to `max`. Without a value the bar keeps moving, for work of unknown duration. */
  value?: number;
  /** Value at which the work is done. Defaults to 100. */
  max?: number;
  severity?: Severity;
  /** Height of the bar. */
  size?: Size;
};
