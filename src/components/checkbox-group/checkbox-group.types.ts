import type { CheckboxProps } from "../checkbox/index.ts";
import type { FieldsetProps } from "../fieldset/index.ts";

/** Name and look that the group hands to its checkboxes. */
export type CheckboxGroupSharedProps = Pick<CheckboxProps, "name" | "size" | "invalid">;

/** A `Fieldset` that keeps the values of its checkboxes as a list. */
export type CheckboxGroupProps = Omit<FieldsetProps, "defaultValue" | keyof CheckboxGroupSharedProps> &
  CheckboxGroupSharedProps & {
    /** `value` of every checked checkbox, if you keep the state yourself. Needs `onValueChange`. */
    value?: string[];
    /** `value` of every checkbox checked at the start, if the group keeps the state itself. */
    defaultValue?: string[];
    /** Called with the new values, in the order in which they were checked. */
    onValueChange?: (value: string[]) => void;
    /** At least one checkbox must be checked before the form can be sent. */
    required?: boolean;
  };
