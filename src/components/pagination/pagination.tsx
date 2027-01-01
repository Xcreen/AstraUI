import type { CSSProperties } from "react";
import { Button } from "../button/index.ts";
import { Select } from "../select/index.ts";
import type { PaginationProps } from "./pagination.types.ts";
import { visiblePages } from "./visible-pages.ts";

const list = "astra:flex astra:flex-wrap astra:items-center astra:gap-control-gap";

// High contrast mode replaces all colors, so without system colors of its own the current page would look like any other.
const currentPage =
  "astra:forced-colors:forced-color-adjust-none astra:forced-colors:bg-[Highlight] astra:forced-colors:text-[HighlightText]";

function Chevron({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden className="astra:rtl:-scale-x-100">
      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  getHref,
  as = "a",
  variant,
  size,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  selectLabel = "Page",
  ...props
}: PaginationProps) {
  const look = { variant: "text", severity: "secondary", size } as const;

  // No handler in link mode, so that the component also works in Server Components.
  function goTo(target: number) {
    if (getHref) return { as, href: getHref(target) };
    return { onClick: target === page ? undefined : () => onPageChange(target) };
  }

  // At the ends, an arrow leads to the page that is already open. With `disabled` it would lose the keyboard focus.
  const previous = Math.max(page - 1, 1);
  const next = Math.min(page + 1, pageCount);

  return (
    <nav aria-label="Pagination" {...props}>
      <ul className={list}>
        <li>
          <Button {...look} {...goTo(previous)} iconOnly aria-label={previousLabel} aria-disabled={page <= 1}>
            <Chevron path="m15 5-7 7 7 7" />
          </Button>
        </li>
        {variant === "select" ? (
          <li>
            <Select
              aria-label={selectLabel}
              size={size}
              options={Array.from({ length: pageCount }, (_, index) => ({ value: `${index + 1}`, label: `${index + 1}` }))}
              value={`${page}`}
              onValueChange={(value) => onPageChange(Number(value))}
              disabled={pageCount <= 1}
              // Room for the longest number, so that the next arrow keeps its place.
              style={{ "--astra-select-width": `${`${pageCount}`.length + 1}ch` } as CSSProperties}
            />
          </li>
        ) : (
          visiblePages(page, pageCount).map((item, index) =>
            item === null ? (
              <li key={`gap-${index}`} aria-hidden>
                …
              </li>
            ) : (
              <li key={item}>
                {item === page ? (
                  <Button size={size} {...goTo(item)} aria-current="page" className={currentPage}>
                    {item}
                  </Button>
                ) : (
                  <Button {...look} {...goTo(item)}>
                    {item}
                  </Button>
                )}
              </li>
            ),
          )
        )}
        <li>
          <Button {...look} {...goTo(next)} iconOnly aria-label={nextLabel} aria-disabled={page >= pageCount}>
            <Chevron path="m9 5 7 7-7 7" />
          </Button>
        </li>
      </ul>
    </nav>
  );
}
