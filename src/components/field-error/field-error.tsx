import { controlText } from "../../utils/control-text.ts";
import type { FieldErrorProps } from "./field-error.types.ts";

const base = "astra:leading-control astra:text-danger-text";

export function FieldError({ size, className, ...props }: FieldErrorProps) {
  if (!props.children) return null;
  return <div {...props} className={[base, controlText[size ?? "normal"], className].filter(Boolean).join(" ")} />;
}
