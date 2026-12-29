let locks = 0;

/** Keeps the page behind an open dialog from scrolling. Returns the function that ends it. */
export function lockScroll() {
  const root = document.documentElement;
  if (locks++ === 0) {
    // Keep the space of a visible scrollbar, so that the page does not jump sideways.
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
  }

  return () => {
    if (--locks > 0) return;
    root.style.scrollbarGutter = "";
    root.style.overflow = "";
  };
}
