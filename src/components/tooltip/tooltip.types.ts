import type { ComponentProps } from "react";
import type { Placement } from "../../types/index.ts";

/** Takes all native props of `<div>` and the `ref`. */
export type TooltipProps = ComponentProps<"div"> & {
  /** Connects it to its trigger: `<Button aria-describedby="copy-tip">` shows `<Tooltip id="copy-tip">`. */
  id: string;
  /** Side of the trigger. Without enough space there, it opens on the opposite side. Defaults to `"top"`. */
  placement?: Placement;
};
