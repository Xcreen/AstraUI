import type { ComponentProps } from "react";
import type { Severity, Size } from "../../types/index.ts";

/** Takes all native props of `<span>` and the `ref`. */
export type SpinnerProps = Omit<ComponentProps<"span">, "children"> & {
  /** What screen readers announce, it is not visible. Defaults to `"Loading"`. */
  label?: string;
  severity?: Severity;
  size?: Size;
};
