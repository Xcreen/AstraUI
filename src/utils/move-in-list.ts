/** The item an arrow key, Home or End leads to, starting over at both ends. `undefined` for any other key. */
export function moveInList<T>(key: string, items: T[], current: T | undefined): T | undefined {
  const index = current === undefined ? -1 : items.indexOf(current);
  switch (key) {
    case "ArrowDown":
      return items[index + 1] ?? items[0];
    case "ArrowUp":
      return items.at(Math.max(index, 0) - 1);
    case "Home":
      return items[0];
    case "End":
      return items.at(-1);
  }
}
