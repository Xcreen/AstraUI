import { createContext } from "react";
import type { ToggleButtonGroupSharedProps } from "./toggle-button-group.types.ts";

type ToggleButtonGroupState = ToggleButtonGroupSharedProps & {
  selected: string[];
  toggle: (value: string) => void;
};

/** In its own file, because `ToggleButton` needs it too. */
export const ToggleButtonGroupContext = createContext<ToggleButtonGroupState | null>(null);
