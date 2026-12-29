import { createContext } from "react";
import type { CheckboxGroupSharedProps } from "./checkbox-group.types.ts";

type CheckboxGroupState = CheckboxGroupSharedProps & {
  selected: string[];
  required: boolean;
  toggle: (value: string) => void;
};

/** In its own file, because `Checkbox` needs it too. */
export const CheckboxGroupContext = createContext<CheckboxGroupState | null>(null);
