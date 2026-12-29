"use client";

import { Button, Tooltip } from "astraui";
import { useRef } from "react";

export function DialogDemo() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button onClick={() => dialog.current?.showModal()}>Publish</Button>
      <dialog
        ref={dialog}
        aria-label="Publish"
        className="m-auto rounded-content bg-content p-6 text-content-text backdrop:bg-black/50"
      >
        <Button aria-describedby="publish-tip">Publish now</Button>
        <Tooltip id="publish-tip">Everyone can see it right away</Tooltip>
      </dialog>
    </>
  );
}
