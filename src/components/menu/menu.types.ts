import type { ComponentProps, ElementType, ReactNode } from "react";
import type { PopoverProps } from "../popover/index.ts";

/** Takes the same props as `Popover`. Give it an `aria-label`, so that screen readers can name it. */
export type MenuProps = PopoverProps;

type MenuItemOwnProps<T extends ElementType> = {
  /** Element or component to render, for example `"a"` or the Next.js `Link`. Defaults to `"button"`. */
  as?: T;
  children?: ReactNode;
  /** Added to the item's own classes. Wins if both set the same property. */
  className?: string;
};

/** `onClick` runs the action. The menu closes on its own. */
export type MenuItemProps<T extends ElementType = "button"> = MenuItemOwnProps<T> &
  Omit<ComponentProps<T>, keyof MenuItemOwnProps<T>>;
