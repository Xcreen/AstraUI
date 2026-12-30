import type { ComponentProps, ElementType } from "react";
import type { Size } from "../../types/index.ts";

type PaginationTarget =
  | {
      /** Called with the number of the chosen page. The pages are buttons. */
      onPageChange: (page: number) => void;
      getHref?: undefined;
      as?: undefined;
    }
  | {
      /** Returns the address of a page. The pages are links, which also works in Server Components. */
      getHref: (page: number) => string;
      /** Link component to render, for example the Next.js `Link`. Defaults to `"a"`. */
      as?: ElementType;
      onPageChange?: undefined;
    };

export type PaginationProps = Omit<ComponentProps<"nav">, "children"> &
  PaginationTarget & {
    /** Number of the current page, starting at 1. */
    page: number;
    /** How many pages there are. */
    pageCount: number;
    size?: Size;
    /** What screen readers call the button to the previous page. Defaults to `"Previous page"`. */
    previousLabel?: string;
    /** What screen readers call the button to the next page. Defaults to `"Next page"`. */
    nextLabel?: string;
    /** Added to the component's own classes. Wins if both set the same property. */
    className?: string;
  };
