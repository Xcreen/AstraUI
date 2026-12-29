import type { ButtonProps, ButtonVariant } from "../button/index.ts";

export type ToggleButtonProps = Omit<ButtonProps, "as" | "variant" | "severity" | "value"> & {
  /** Look while not pressed. Without a variant it is filled. A pressed button is always filled. */
  variant?: Exclude<ButtonVariant, "link">;
  /** Pressed or not, if you keep the state yourself. Needs `onPressedChange`. Ignored in a group that has the state. */
  pressed?: boolean;
  /** Pressed at the start, if the button keeps the state itself. */
  defaultPressed?: boolean;
  /** Called with the new state. In a group, use the group's `onValueChange` instead. */
  onPressedChange?: (pressed: boolean) => void;
  /** Names the button in the `value` of a `ToggleButtonGroup`. Without it, the button is not part of the selection. */
  value?: string;
};
