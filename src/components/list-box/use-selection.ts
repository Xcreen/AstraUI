import { useState } from "react";
import type { ListBoxSelection } from "./list-box.types.ts";

/** One value, several or none: always a list from here on. */
export function useSelection({ multiple, value, defaultValue, onValueChange }: ListBoxSelection) {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const all = [(value === undefined ? ownValue : value) ?? []].flat();
  const selected = multiple ? all : all.slice(0, 1);

  function choose(item: string) {
    if (multiple) {
      const next = selected.includes(item) ? selected.filter((other) => other !== item) : [...selected, item];
      setOwnValue(next);
      onValueChange?.(next);
    } else if (!selected.includes(item)) {
      setOwnValue(item);
      onValueChange?.(item);
    }
  }

  return { selected, choose, reset: () => setOwnValue(defaultValue) };
}
