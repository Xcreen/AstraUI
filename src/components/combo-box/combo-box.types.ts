import type { OpenAnimation } from "../../types/index.ts";
import type { InputProps } from "../input/index.ts";
import type { ListBoxOption } from "../list-box/index.ts";

/**
 * Takes the native props of `<input>` and the `ref`. `name` submits the `value` of the option, not its label.
 * Give it a `Label` or an `aria-label`, a placeholder does not replace them.
 */
export type ComboBoxProps = Omit<InputProps, "type" | "value" | "defaultValue"> & {
  options: ListBoxOption[];
  /** `value` of the chosen option, `null` for none, if you keep the state yourself. Needs `onValueChange`. */
  value?: string | null;
  /** `value` of the option chosen at the start, if the component keeps the state itself. */
  defaultValue?: string | null;
  /** Called with the new value, or `null` after the text was deleted. */
  onValueChange?: (value: string | null) => void;
  /** Called with the text on every keystroke, for example to load matching options. */
  onInputValueChange?: (text: string) => void;
  /** Set to `false` if `options` already fit the text, for example because a server searched. Defaults to `true`. */
  filter?: boolean;
  /** Also accepts text that is not in the list. It then becomes the value. */
  allowCustom?: boolean;
  /** Shows `loadingMessage` in the list. */
  loading?: boolean;
  /** Defaults to "Loading…". */
  loadingMessage?: string;
  /** Shown when no option fits. Defaults to "No results". */
  emptyMessage?: string;
  /** How the list opens and closes. Defaults to `"fade"`. */
  animation?: OpenAnimation;
};
