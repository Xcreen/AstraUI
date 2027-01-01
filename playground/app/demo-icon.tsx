const icons = {
  check: "m5 13 4 4L19 7",
  close: "M6 6l12 12M18 6 6 18",
  left: "m15 5-7 7 7 7",
  right: "m9 5 7 7-7 7",
  down: "m5 9 7 7 7-7",
  alignLeft: "M4 6h16M4 12h10M4 18h13",
  alignCenter: "M4 6h16M7 12h10M5 18h14",
  alignRight: "M4 6h16M10 12h10M7 18h13",
  plus: "M12 5v14M5 12h14",
  more: "M5 11.5a.5.5 0 1 0 .01 0zM12 11.5a.5.5 0 1 0 .01 0zM19 11.5a.5.5 0 1 0 .01 0z",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zm5-1.5L20 20",
  refresh: "M19 12a7 7 0 1 1-2-5l2 2m0-5v5h-5",
  settings: "M3 7h8M19 7h2M3 17h2M13 17h8M15 4a3 3 0 1 0 .01 0zM9 14a3 3 0 1 0 .01 0z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l1 1H5zm4.5 4.5h3",
  heart: "M12 20 4.6 12.6a4.6 4.6 0 0 1 7.4-5.3 4.6 4.6 0 0 1 7.4 5.3z",
};

/** Lives outside the page folders, so that the example code shows `<Icon />` and not the drawing. */
export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
      <path d={icons[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
