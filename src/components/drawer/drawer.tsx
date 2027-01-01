import { fade, reducedFade, reveal } from "../../utils/open-animations.ts";
import { Modal } from "../dialog/modal.tsx";
import type { DrawerProps } from "./drawer.types.ts";

// The focus ring goes inside, outside it would be cut off by the edge of the screen.
const base =
  "astra:h-full astra:max-h-none astra:w-(--astra-drawer-width) astra:focus-visible:-outline-offset-(--astra-focus-ring-width)";

const positions = {
  left: "astra:mr-auto astra:border-r",
  right: "astra:ml-auto astra:border-l",
};

// No "spring": the overshoot would leave a gap at the edge of the screen.
const animations = {
  left: {
    fade,
    slide: `${reducedFade} astra:motion-safe:starting:-translate-x-full astra:motion-safe:inert:-translate-x-full`,
    reveal: `${reveal} astra:motion-safe:starting:[clip-path:inset(0_100%_0_0)] astra:motion-safe:inert:[clip-path:inset(0_100%_0_0)]`,
    none: null,
  },
  right: {
    fade,
    slide: `${reducedFade} astra:motion-safe:starting:translate-x-full astra:motion-safe:inert:translate-x-full`,
    reveal: `${reveal} astra:motion-safe:starting:[clip-path:inset(0_0_0_100%)] astra:motion-safe:inert:[clip-path:inset(0_0_0_100%)]`,
    none: null,
  },
};

export function Drawer({ position = "left", animation = "slide", ...props }: DrawerProps) {
  const look = `${base} ${positions[position]}`;
  return <Modal closedby="any" {...props} look={look} motion={animations[position][animation]} />;
}
