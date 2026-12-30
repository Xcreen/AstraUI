"use client";

import { Button, Drawer } from "astraui";
import { useState } from "react";

export function ClassesDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open amber drawer</Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title="Amber"
        className="w-96 rounded-r-2xl border-amber-300 bg-amber-100 text-amber-950"
      >
        <p>Wider, round and with other colors.</p>
      </Drawer>
    </>
  );
}
