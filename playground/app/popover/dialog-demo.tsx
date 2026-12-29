"use client";

import { Button, Popover } from "astraui";
import { useRef } from "react";

export function DialogDemo() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button onClick={() => dialog.current?.showModal()}>Open dialog</Button>
      <dialog
        ref={dialog}
        aria-label="Share"
        className="m-auto rounded-content bg-content p-6 text-content-text backdrop:bg-black/50"
      >
        <Button severity="secondary" popoverTarget="help">
          Help
        </Button>
        <Popover id="help" aria-label="Help">
          Escape closes this popover first, then the dialog.
        </Popover>
      </dialog>
    </>
  );
}
