import type { FieldsetProps } from "../fieldset/index.ts";
import type { RadioProps } from "../radio/index.ts";

/** A `Fieldset` of which one `Radio` can be chosen. */
export type RadioGroupProps = Omit<FieldsetProps, "defaultValue" | "role"> & {
  /** `value` of the chosen option, `null` for none, if you keep the state yourself. Needs `onValueChange`. */
  value?: string | null;
  /** `value` of the option chosen at the start, if the group keeps the state itself. */
  defaultValue?: string;
  /** Called with the new value. */
  onValueChange?: (value: string) => void;
  /** Name in forms. Without one, the group makes one up, which is then sent as well. */
  name?: string;
  /** An option must be chosen before the form can be sent. */
  required?: boolean;
  /** Size of the legend, the texts and all options. An option that sets one itself keeps its own. */
  size?: RadioProps["size"];
};
