"use client";

import { Button, toast } from "astraui";
import { useState } from "react";

export function UndoDemo() {
  const [deleted, setDeleted] = useState(false);

  function deleteFile() {
    setDeleted(true);
    const remove = toast({
      title: "File deleted",
      duration: Infinity,
      description: (
        <Button
          variant="outlined"
          size="small"
          className="mt-2"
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
