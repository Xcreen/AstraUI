import type { ComponentProps, ReactNode } from "react";

export type DisclosureProps = Omit<ComponentProps<"details">, "title" | "open"> & {
  /** Always visible. A click on it opens and closes the section. */
  title: ReactNode;
  /** Open or closed, if you keep the state yourself. Needs `onOpenChange`. */
  open?: boolean;
  /** Open at the start, if the section keeps the state itself. */
  defaultOpen?: boolean;
  /** Called with the new state. */
  onOpenChange?: (open: boolean) => void;
  /** The content that opens and closes. */
  children?: ReactNode;
  /** Added to the section's own classes. Wins if both set the same property. */
  className?: string;
};
