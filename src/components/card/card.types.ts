import type { ComponentProps, ReactNode } from "react";

/** Takes all native props of `<div>` and the `ref`, except for the native `title`. */
export type CardProps = Omit<ComponentProps<"div">, "title"> & {
  /** Heading of the card. */
  title?: ReactNode;
  /** Level of the heading in the outline of the page, it does not change the look. Defaults to `2`. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Buttons or links in a row below the content. */
  actions?: ReactNode;
};
