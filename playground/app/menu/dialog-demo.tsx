"use client";

import { Button, Menu, MenuItem } from "astraui";
import { useRef, useState } from "react";

export function DialogDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [done, setDone] = useState("nothing yet");

  return (
    <>
      <Button severity="secondary" popoverTarget="file-actions" aria-haspopup="menu">
        File
      </Button>
      <Menu id="file-actions" aria-label="File">
        <MenuItem onClick={() => setDone("copied")}>Copy</MenuItem>
        <MenuItem onClick={() => dialog.current?.showModal()}>Rename…</MenuItem>
      </Menu>
      <span>Last action: {done}</span>
      <dialog
        ref={dialog}
        aria-label="Rename"
        className="m-auto rounded-content bg-content p-6 text-content-text backdrop:bg-black/50"
      >
        <Button popoverTarget="name-actions" aria-haspopup="menu">
          More
        </Button>
        <Menu id="name-actions" aria-label="More">
          <MenuItem onClick={() => setDone("numbered")}>Add a number</MenuItem>
          <MenuItem onClick={() => setDone("dated")}>Add the date</MenuItem>
        </Menu>
      </dialog>
    </>
  );
}
