import type { ComponentProps } from "react";

/** Takes all native props of `<div>` and the `ref`. `children` is a label in the middle of the line. */
export type DividerProps = ComponentProps<"div"> & {
  /** Direction of the line. Defaults to `"horizontal"`. A vertical one gets its height from a flex or grid row. */
  orientation?: "horizontal" | "vertical";
};
