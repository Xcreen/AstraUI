/// <reference types="vite/client" />
import { compile } from "tailwindcss";
import tailwindTheme from "tailwindcss/theme.css?raw";
import { expect } from "vitest";
import astraTheme from "../../theme.css?raw";

/** Checks that every class of a component generates CSS and is in the layer that a user's `className` wins against. */
export async function expectOwnClasses(elements: Element[]) {
  const tailwind = await compile(`${tailwindTheme}\n${astraTheme}\n@tailwind utilities;`);
  let css = tailwind.build([]);
  for (const name of new Set(elements.flatMap((element) => [...element.classList]))) {
    expect(name).toMatch(/^astra:/);
    const next = tailwind.build([name]);
    expect(next, `${name} generates no CSS`).not.toBe(css);
    css = next;
  }
}
