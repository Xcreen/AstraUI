import type { ComponentProps, ReactNode } from "react";
import type { Size } from "../../types/index.ts";

/** Takes all native props of `<fieldset>` and the `ref`. `disabled` turns off everything in it, without exceptions. */
export type FieldsetProps = ComponentProps<"fieldset"> & {
  /** Name of the group above its fields. Without one, the group needs an `aria-label`. */
  legend?: ReactNode;
  /** Help text below the legend. */
  description?: ReactNode;
  /** Error message below the fields. Also shows the legend in the error color, unless you set `invalid` yourself. */
  error?: ReactNode;
  /** Shows the legend in the error color, with or without a message. */
  invalid?: boolean;
  /** Text size of legend, help text and error message. The fields keep their own. */
  size?: Size;
};
