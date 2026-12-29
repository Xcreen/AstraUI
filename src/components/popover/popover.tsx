import { Overlay } from "./overlay.tsx";
import type { PopoverProps } from "./popover.types.ts";

const base = "astra:p-(--astra-overlay-padding)";

export function Popover({ className, ...props }: PopoverProps) {
  // With a role, screen readers announce an `aria-label`.
  return <Overlay role="group" {...props} className={className ? `${base} ${className}` : base} />;
}
