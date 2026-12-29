"use client";

import { Button, Dialog } from "astraui";
import { useState } from "react";

export function LongDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Read terms</Button>
      <Dialog open={open} onOpenChange={setOpen} closedby="any" title="Terms">
        {Array.from({ length: 30 }, (_, index) => (
          <p key={index} className="mb-3">
            {index + 1}. Please treat other people the way you would like to be treated.
          </p>
        ))}
      </Dialog>
    </>
  );
}
