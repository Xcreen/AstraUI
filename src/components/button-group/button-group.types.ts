import type { ComponentProps, ReactNode } from "react";
import type { ButtonProps } from "../button/index.ts";

/** Look and state that the group hands to its buttons. */
export type ButtonGroupSharedProps = Pick<
  ButtonProps,
  "variant" | "severity" | "size" | "raised" | "rounded" | "disabled"
>;

/**
 * The props shared with `Button` apply to every `Button` that is a direct child. A button that sets one itself keeps
 * its own value, for example `disabled={false}` in a disabled group. `disabled` does not reach links.
 */
export type ButtonGroupProps = ButtonGroupSharedProps &
  Omit<ComponentProps<"div">, keyof ButtonGroupSharedProps> & {
    /** Direction in which the buttons are lined up. Defaults to `"horizontal"`. */
    orientation?: "horizontal" | "vertical";
    /** Takes the full width of the container. In a horizontal group, the buttons share it equally. */
    fluid?: boolean;
    children?: ReactNode;
    /** Added to the group's own classes. Wins if both set the same property. */
    className?: string;
  };
