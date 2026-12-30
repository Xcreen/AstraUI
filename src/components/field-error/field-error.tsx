import type { FieldErrorProps } from "./field-error.types.ts";

const base = "astra:text-control astra:leading-control astra:text-danger-text";

export function FieldError({ className, ...props }: FieldErrorProps) {
  if (!props.children) return null;
  return <div {...props} className={className ? `${base} ${className}` : base} />;
}
