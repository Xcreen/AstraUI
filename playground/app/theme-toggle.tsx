"use client";

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={() => document.documentElement.classList.toggle("dark")}
      className="cursor-pointer rounded-control border border-content-border px-control-x py-control-y text-control hover:bg-content-hover focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      Toggle dark mode
    </button>
  );
}
