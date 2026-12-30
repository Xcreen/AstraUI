import type { ComponentProps } from "react";
import type { Size } from "../../types/index.ts";

export type ListBoxOption = {
  /** Unique in the list. */
  value: string;
  label: string;
  disabled?: boolean;
};

type SingleSelection = {
  /** Allows several selected options at once. `value` is then an array. */
  multiple?: false;
  /** `value` of the selected option, `null` for none, if you keep the state yourself. Needs `onValueChange`. */
  value?: string | null;
  /** `value` of the option selected at the start, if the component keeps the state itself. */
  defaultValue?: string | null;
  /** Called with the new value. */
  onValueChange?: (value: string) => void;
};

type MultipleSelection = {
  /** Allows several selected options at once. `value` is then an array. */
  multiple: true;
  /** `value` of every selected option, if you keep the state yourself. Needs `onValueChange`. */
  value?: string[];
  /** `value` of every option selected at the start, if the component keeps the state itself. */
  defaultValue?: string[];
  /** Called with the new values, in the order in which they were selected. */
  onValueChange?: (value: string[]) => void;
};

export type ListBoxSelection = SingleSelection | MultipleSelection;

/** Takes all native props of `<ul>` and the `ref`. Give it an `aria-label`, so that screen readers can name it. */
export type ListBoxProps = Omit<ComponentProps<"ul">, "children" | "defaultValue"> &
  ListBoxSelection & {
    options: ListBoxOption[];
    size?: Size;
    disabled?: boolean;
  };
