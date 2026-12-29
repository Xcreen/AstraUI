import { createContext } from "react";

/** Native `name` for the sections of an `Accordion`. The browser keeps only one section with the same name open. */
export const AccordionContext = createContext<string | undefined>(undefined);
