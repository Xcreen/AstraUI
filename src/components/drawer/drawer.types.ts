import type { DialogProps } from "../dialog/index.ts";

export type DrawerPosition = "left" | "right";

/** Everything except `position` works as for `Dialog`. */
export type DrawerProps = DialogProps & {
  /** Side of the screen it slides in from. Defaults to `"left"`. */
  position?: DrawerPosition;
};
