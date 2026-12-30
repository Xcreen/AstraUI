import { createContext } from "react";
import type { RadioGroupProps } from "./radio-group.types.ts";

type RadioGroupState = Pick<
  RadioGroupProps,
  "value" | "defaultValue" | "onValueChange" | "required" | "invalid" | "size"
> & { name: string };

/** In its own file, because `Radio` needs it too. */
export const RadioGroupContext = createContext<RadioGroupState | null>(null);
