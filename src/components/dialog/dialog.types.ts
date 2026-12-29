import type { ComponentProps, ReactNode } from "react";

/** All other native props and the `ref` go to the `<dialog>`. */
export type DialogProps = Omit<ComponentProps<"dialog">, "open" | "title"> & {
  open: boolean;
  /** Called with `false` when the user closes the dialog, for example with Escape. It stays open until `open` changes. */
  onOpenChange: (open: boolean) => void;
  /** Heading, also the name for screen readers. Without one, the dialog needs an `aria-label`. */
  title?: ReactNode;
  /** Name of the close button for screen readers. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Added to the dialog's own classes. Wins if both set the same property. */
  className?: string;
};
