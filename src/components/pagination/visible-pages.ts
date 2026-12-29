/**
 * Page numbers to show, with `null` for a gap. The first, the last and the pages around the current one are always
 * there. From 7 pages on there are always 7 entries, so that the buttons keep their place.
 */
export function visiblePages(page: number, pageCount: number) {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);

  // First of the three pages in the middle.
  const middle = Math.min(Math.max(page - 1, 3), pageCount - 4);
  return [
    1,
    middle === 3 ? 2 : null,
    middle,
    middle + 1,
    middle + 2,
    middle === pageCount - 4 ? pageCount - 1 : null,
    pageCount,
  ];
}
