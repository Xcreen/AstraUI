import { extendTailwindMerge, type ClassNameValue } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  // `rounded-border` comes from tailwindcss-primeui, so tailwind-merge does not know it.
  extend: { theme: { radius: ["border"] } },
});

export function cn(...inputs: ClassNameValue[]) {
  return twMerge(inputs);
}
