import type { LabelProps } from "./label.types.ts";

// The state comes from the element right after the label, so that nobody has to set it twice.
// The empty text after the slash keeps the asterisk out of the name that screen readers announce.
const base =
  "astra:text-control astra:leading-control astra:font-control astra:text-content-text " +
  "astra:has-[+:disabled]:opacity-(--astra-disabled-opacity) astra:has-[+[aria-invalid=true]]:text-danger-text " +
  "astra:has-[+:required]:after:text-danger-text astra:has-[+:required]:after:content-['_*'/'']";

export function Label({ className, ...props }: LabelProps) {
  return <label {...props} className={className ? `${base} ${className}` : base} />;
}
