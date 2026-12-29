import type { DescriptionProps } from "./description.types.ts";

const base = "astra:text-control astra:leading-control astra:text-content-muted";

export function Description({ className, ...props }: DescriptionProps) {
  return <div {...props} className={className ? `${base} ${className}` : base} />;
}
