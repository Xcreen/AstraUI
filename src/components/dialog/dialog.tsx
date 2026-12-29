import type { DialogProps } from "./dialog.types.ts";
import { Modal } from "./modal.tsx";

const look =
  "astra:m-auto astra:w-(--astra-dialog-width) astra:rounded-content astra:border astra:focus-visible:outline-offset-(--astra-focus-ring-offset) " +
  "astra:transition-opacity astra:starting:opacity-0";

export function Dialog(props: DialogProps) {
  return <Modal {...props} look={look} />;
}
