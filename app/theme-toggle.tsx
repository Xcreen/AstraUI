"use client";

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={() => document.documentElement.classList.toggle("dark")}
      className="cursor-pointer rounded-border border border-surface px-3 py-1.5 text-sm hover:bg-emphasis focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      Toggle dark mode
    </button>
  );
}
