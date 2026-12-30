import { Modal } from "../dialog/modal.tsx";
import type { DrawerProps } from "./drawer.types.ts";

// The focus ring goes inside, outside it would be cut off by the edge of the screen.
const base =
  "astra:h-full astra:max-h-none astra:w-(--astra-drawer-width) astra:focus-visible:-outline-offset-(--astra-focus-ring-width) " +
  "astra:transition-[translate] astra:motion-reduce:transition-none";

const positions = {
  left: "astra:mr-auto astra:border-r astra:starting:-translate-x-full",
  right: "astra:ml-auto astra:border-l astra:starting:translate-x-full",
};

export function Drawer({ position = "left", ...props }: DrawerProps) {
  return <Modal closedby="any" {...props} look={`${base} ${positions[position]}`} />;
}
