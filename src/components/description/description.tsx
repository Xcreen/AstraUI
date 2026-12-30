import { controlText } from "../../utils/control-text.ts";
import type { DescriptionProps } from "./description.types.ts";

const base = "astra:leading-control astra:text-content-muted";

export function Description({ size, className, ...props }: DescriptionProps) {
  return <div {...props} className={[base, controlText[size ?? "normal"], className].filter(Boolean).join(" ")} />;
}
