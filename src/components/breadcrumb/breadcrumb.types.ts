import type { ComponentProps, ElementType, ReactNode } from "react";

export type BreadcrumbProps = ComponentProps<"nav"> & {
  /** One `BreadcrumbItem` per level, from the start page to the current page. */
  children?: ReactNode;
  /** Added to the breadcrumb's own classes. Wins if both set the same property. */
  className?: string;
};

type BreadcrumbItemOwnProps<T extends ElementType> = {
  /** Link component to render, for example the Next.js `Link`. Defaults to `"a"`. */
  as?: T;
  children?: ReactNode;
  /** Added to the item's own classes. Wins if both set the same property. */
  className?: string;
};

/** An item with an `href` is a link. Without one it is the current page. */
export type BreadcrumbItemProps<T extends ElementType = "a"> = BreadcrumbItemOwnProps<T> &
  Omit<ComponentProps<T>, keyof BreadcrumbItemOwnProps<T>>;
