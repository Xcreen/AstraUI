"use client";

import { Button, Dialog } from "astraui";
import { useState } from "react";

export function ClassesDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open amber dialog</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Amber"
        className="w-80 border-amber-300 bg-amber-100 text-amber-950 backdrop:bg-amber-950/60"
      >
        <p>Narrower and with other colors.</p>
      </Dialog>
    </>
  );
}
