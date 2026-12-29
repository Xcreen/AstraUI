"use client";

import { Button, Disclosure } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(!open)}>
        {open ? "Hide details" : "Show details"}
      </Button>
      <Disclosure title="Order details" open={open} onOpenChange={setOpen} className="w-full">
        3 items, delivered on Friday.
      </Disclosure>
    </>
  );
}
