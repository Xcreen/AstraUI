"use client";

import { Button, Dialog } from "astraui";
import { useState } from "react";

export function ConfirmDemo() {
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  function discard() {
    setConfirming(false);
    setOpen(false);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Write message</Button>
      <Dialog open={open} onOpenChange={() => setConfirming(true)} title="New message">
        <textarea
          aria-label="Message"
          autoFocus
          className="w-full rounded-control border border-control-border p-2 outline-focus-ring"
        />
        <Dialog
          open={confirming}
          onOpenChange={setConfirming}
          role="alertdialog"
          title="Discard message?"
          aria-describedby="discard-text"
          className="max-w-sm"
          actions={
            <>
              <Button severity="secondary" autoFocus onClick={() => setConfirming(false)}>
                Keep writing
              </Button>
              <Button severity="danger" onClick={discard}>
                Discard
              </Button>
            </>
          }
        >
          <p id="discard-text">Your text will be lost.</p>
        </Dialog>
      </Dialog>
    </>
  );
}
