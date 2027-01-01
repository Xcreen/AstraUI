import type { OpenAnimation } from "../../types/index.ts";
import type { DialogProps } from "../dialog/index.ts";

export type DrawerPosition = "left" | "right";

/** Everything except `position` and `animation` works as for `Dialog`. */
export type DrawerProps = Omit<DialogProps, "animation"> & {
  /** Side of the screen it slides in from. Defaults to `"left"`. */
  position?: DrawerPosition;
  /** How it opens and closes. `"slide"` comes in from its side of the screen. Defaults to `"slide"`. */
  animation?: Exclude<OpenAnimation, "spring">;
};
