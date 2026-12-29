"use client";

import { Button, Select } from "astraui";
import { useRef } from "react";

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
];

export function DialogDemo() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button onClick={() => dialog.current?.showModal()}>Invite</Button>
      <dialog
        ref={dialog}
        aria-label="Invite"
        className="m-auto rounded-content bg-content p-6 text-content-text backdrop:bg-black/50"
      >
        <Select aria-label="Role" options={roles} defaultValue="viewer" />
      </dialog>
    </>
  );
}
