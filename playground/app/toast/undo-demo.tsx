"use client";

import { Button, toast } from "astraui";
import { useState } from "react";

export function UndoDemo() {
  const [deleted, setDeleted] = useState(false);

  function deleteFile() {
    setDeleted(true);
    const remove = toast({
      title: "File deleted",
      description: "report.pdf is in the trash.",
      duration: Infinity,
      action: (
        <Button
          severity="secondary"
          rounded
          onClick={() => {
            setDeleted(false);
            remove();
          }}
        >
          Undo
        </Button>
      ),
    });
  }

  return (
    <>
      <Button severity="danger" aria-disabled={deleted} onClick={deleteFile}>
        Delete file
      </Button>
      <span>{deleted ? "No files" : "report.pdf"}</span>
    </>
  );
}
