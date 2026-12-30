import { controlText } from "../../utils/control-text.ts";
import type { LabelProps } from "./label.types.ts";

// The state comes from the input right after the label, so that nobody has to set it twice. It can be in an InputGroup.
// The empty text after the slash keeps the asterisk out of the name that screen readers announce.
const base =
  "astra:leading-control astra:font-control astra:text-content-text " +
  "astra:has-[+:disabled]:opacity-(--astra-disabled-opacity) astra:has-[+[aria-invalid=true]]:text-danger-text " +
  "astra:has-[+:required]:after:text-danger-text astra:has-[+:required]:after:content-['_*'/''] " +
  "astra:has-[+[data-input-group]>input:disabled]:opacity-(--astra-disabled-opacity) " +
  "astra:has-[+[data-input-group]>[aria-invalid=true]]:text-danger-text " +
  "astra:has-[+:user-invalid:not([aria-invalid=false])]:text-danger-text " +
  "astra:has-[+[data-input-group]>:user-invalid:not([aria-invalid=false])]:text-danger-text " +
  "astra:has-[+[data-input-group]>:required]:after:text-danger-text " +
  "astra:has-[+[data-input-group]>:required]:after:content-['_*'/'']";

export function Label({ size, className, ...props }: LabelProps) {
  return <label {...props} className={[base, controlText[size ?? "normal"], className].filter(Boolean).join(" ")} />;
}
