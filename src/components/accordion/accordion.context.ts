import { createContext } from "react";
import type { OpenAnimation } from "../../types/index.ts";

type AccordionContextValue = {
  /** Native `name` for the sections. The browser keeps only one section with the same name open. */
  name?: string;
  animation?: OpenAnimation;
};

/** What an `Accordion` passes to its sections. */
export const AccordionContext = createContext<AccordionContextValue>({});
