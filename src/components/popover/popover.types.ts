import type { ComponentProps } from "react";
import type { Placement } from "../../types/index.ts";

/** Takes all native props of `<div>` and the `ref`, for example for `ref.current.hidePopover()`. */
export type PopoverProps = ComponentProps<"div"> & {
  /** Connects it to its trigger: `<Button popoverTarget="filter">` opens `<Popover id="filter">`. */
  id: string;
  /** Side of the trigger. Without enough space there, it opens on the opposite side. Defaults to `"bottom"`. */
  placement?: Placement;
};
