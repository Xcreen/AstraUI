"use client";

import { Button, Dialog } from "astraui";
import { useState } from "react";

export function BasicDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Show details</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Order details">
        <p>Your order is on its way and arrives on Friday.</p>
      </Dialog>
    </>
  );
}
