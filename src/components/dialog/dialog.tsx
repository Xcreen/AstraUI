import { fade, reveal, spring } from "../../utils/open-animations.ts";
import type { DialogProps } from "./dialog.types.ts";
import { Modal } from "./modal.tsx";

const look =
  "astra:m-auto astra:w-(--astra-dialog-width) astra:rounded-content astra:border astra:focus-visible:outline-offset-(--astra-focus-ring-offset)";

const animations = {
  fade,
  slide: `${fade} astra:motion-safe:starting:translate-y-(--astra-dialog-slide) astra:motion-safe:inert:translate-y-(--astra-dialog-slide)`,
  // Twice as far, otherwise the overshoot is too small to see.
  spring:
    `${spring} astra:motion-safe:starting:translate-y-[calc(2*var(--astra-dialog-slide))] ` +
    "astra:motion-safe:inert:translate-y-[calc(2*var(--astra-dialog-slide))]",
  reveal: `${reveal} astra:motion-safe:starting:[clip-path:inset(50%_0)] astra:motion-safe:inert:[clip-path:inset(50%_0)]`,
  none: null,
};

export function Dialog({ animation = "fade", ...props }: DialogProps) {
  return <Modal {...props} look={look} motion={animations[animation]} />;
}
