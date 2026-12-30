import type { ComponentProps } from "react";
import type { Size } from "../../types/index.ts";

/**
 * Takes all native props of `<div>` and the `ref`. Give it an `id` and set that as `aria-describedby` of the field, so
 * that screen readers announce the text with it.
 */
export type DescriptionProps = ComponentProps<"div"> & {
  /** Text size. Use the same as for the field. */
  size?: Size;
};
