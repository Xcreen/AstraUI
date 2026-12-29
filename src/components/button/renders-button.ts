/** Custom button wrappers forward native props. Links such as Next.js Link take an href instead. */
export function rendersButton(as: unknown, props: object) {
  if (as === undefined || as === "button") return true;
  return typeof as !== "string" && !("href" in props);
}
