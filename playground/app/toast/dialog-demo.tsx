"use client";

import { Button, Dialog, toast } from "astraui";
import { useState } from "react";

export function DialogDemo() {
  const [open, setOpen] = useState(false);

  function send() {
    toast({ title: "Invitation sent", severity: "success" });
    setOpen(false);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Invite</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Invite">
        <div className="flex gap-2">
          <Button
            severity="secondary"
            onClick={() => toast({ title: "Not possible", description: "Enter an address.", severity: "danger" })}
          >
            Check
          </Button>
          <Button onClick={send}>Send and close</Button>
        </div>
      </Dialog>
    </>
  );
}
