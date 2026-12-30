import type { ComponentProps } from "react";

/** Set the size with `className`. Without one, it is as wide as the container and as high as one line of text. */
export type SkeletonProps = Omit<ComponentProps<"span">, "children"> & {
  /** Fully rounded corners. */
  rounded?: boolean;
};
