const icons = {
  check: "m5 13 4 4L19 7",
  close: "M6 6l12 12M18 6 6 18",
  left: "m15 5-7 7 7 7",
  right: "m9 5 7 7-7 7",
  down: "m5 9 7 7 7-7",
  alignLeft: "M4 6h16M4 12h10M4 18h13",
  alignCenter: "M4 6h16M7 12h10M5 18h14",
  alignRight: "M4 6h16M10 12h10M7 18h13",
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
