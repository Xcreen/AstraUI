import type { ComponentProps } from "react";
import type { InputProps } from "../input/index.ts";
import type { ListBoxOption, ListBoxSelection } from "../list-box/index.ts";
import type { PopoverProps } from "../popover/index.ts";

/**
 * Takes all native props of `<button>` and the `ref`. `name`, `form` and `required` work as for a native `<select>`.
 * Give it a `Label` or an `aria-label`, a placeholder does not replace them.
 */
export type SelectProps = Omit<
  ComponentProps<"button">,
  "children" | "type" | "value" | "defaultValue" | "popoverTarget" | "popoverTargetAction"
> &
  Pick<InputProps, "variant" | "size" | "invalid" | "fluid" | "required"> &
  Pick<PopoverProps, "animation"> &
  ListBoxSelection & {
    options: ListBoxOption[];
    /** Text to show while nothing is selected. */
    placeholder?: string;
    /** Shows a search field above the options. */
    filter?: boolean;
    /** Text in the empty search field and its name for screen readers. Defaults to "Search". */
    filterPlaceholder?: string;
    /** Shown when no option fits the search. Defaults to "No results". */
    emptyMessage?: string;
  };
