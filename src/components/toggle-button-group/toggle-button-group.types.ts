import type { ButtonGroupProps } from "../button-group/index.ts";
import type { ToggleButtonProps } from "../toggle-button/index.ts";

/** Look and state that the group hands to its buttons. */
export type ToggleButtonGroupSharedProps = Pick<
  ToggleButtonProps,
  "variant" | "size" | "raised" | "rounded" | "disabled"
>;

type SingleSelection = {
  /** Allows several pressed buttons at once. `value` is then an array. */
  multiple?: false;
  /** `value` of the pressed button, `null` for none, if you keep the state yourself. Needs `onValueChange`. */
  value?: string | null;
  /** `value` of the button pressed at the start, if the group keeps the state itself. */
  defaultValue?: string | null;
  /** Called with the new value. */
  onValueChange?: (value: string | null) => void;
};

type MultipleSelection = {
  /** Allows several pressed buttons at once. `value` is then an array. */
  multiple: true;
  /** `value` of every pressed button, if you keep the state yourself. Needs `onValueChange`. */
  value?: string[];
  /** `value` of every button pressed at the start, if the group keeps the state itself. */
  defaultValue?: string[];
  /** Called with the new values, in the order in which they were pressed. */
  onValueChange?: (value: string[]) => void;
};

/**
 * The props shared with `ToggleButton` apply to every `ToggleButton` in the group. A button that sets one itself keeps
 * its own value, for example `disabled={false}` in a disabled group.
 */
export type ToggleButtonGroupProps = ToggleButtonGroupSharedProps &
  Omit<ButtonGroupProps, keyof ToggleButtonGroupSharedProps | "severity" | "defaultValue"> &
  (SingleSelection | MultipleSelection) & {
    /** Set to `false` to keep the last pressed button pressed. Defaults to `true`. */
    allowEmpty?: boolean;
  };
