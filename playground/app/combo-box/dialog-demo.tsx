"use client";

import { Button, ComboBox } from "astraui";
import { useRef } from "react";

const people = [
  { value: "ada", label: "Ada" },
  { value: "grace", label: "Grace" },
];

export function DialogDemo() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button onClick={() => dialog.current?.showModal()}>Assign</Button>
      <dialog
        ref={dialog}
        aria-label="Assign"
        className="m-auto rounded-content bg-content p-6 text-content-text backdrop:bg-black/50"
      >
        <ComboBox aria-label="Assignee" options={people} />
      </dialog>
    </>
  );
}
