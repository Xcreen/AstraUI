import { useRef } from "react";

const PAUSE = 500;

/** Returns a function that finds the item whose text starts with the letters typed in quick succession. */
export function useTypeahead() {
  const typed = useRef({ text: "", time: 0 });

  return function find<T>(key: string, items: T[], current: T | undefined, textOf: (item: T) => string) {
    // shortcut: no search for text with a space in it, because Space selects. Add it when long lists need it.
    if (key.length !== 1 || key === " ") return;

    const time = Date.now();
    const text = (time - typed.current.time > PAUSE ? "" : typed.current.text) + key.toLowerCase();
    typed.current = { text, time };

    // The same letter again leads to the next match.
    const repeated = [...text].every((letter) => letter === text[0]);
    const search = repeated ? text[0] : text;
    const index = current === undefined ? -1 : items.indexOf(current);
    const start = Math.max(index + (repeated ? 1 : 0), 0);
    return [...items.slice(start), ...items.slice(0, start)].find((item) =>
      textOf(item).trim().toLowerCase().startsWith(search),
    );
  };
}
