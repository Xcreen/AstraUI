import type { ComponentProps } from "react";
import type { Size } from "../../types/index.ts";

/**
 * Takes all native props of `<label>` and the `ref`. Connect it with `htmlFor` to the `id` of the input.
 * Directly before the input, it also shows whether that is required, invalid or disabled.
 */
export type LabelProps = ComponentProps<"label"> & {
  /** Text size. Use the same as for the input. */
  size?: Size;
};
