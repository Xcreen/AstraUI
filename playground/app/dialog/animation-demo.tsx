"use client";

import { Button, Dialog } from "astraui";
import { useState } from "react";

export function AnimationDemo() {
  const [open, setOpen] = useState(false);
  const [animation, setAnimation] = useState<"fade" | "slide" | "spring" | "reveal" | "none">();

  return (
    <>
      {(["fade", "slide", "spring", "reveal", "none"] as const).map((name) => (
        <Button
          key={name}
          severity="secondary"
          onClick={() => {
            setAnimation(name);
            setOpen(true);
          }}
        >
          {name}
        </Button>
      ))}
      <Dialog open={open} onOpenChange={setOpen} animation={animation} title={`Animation: ${animation}`}>
        <p>Close it to see the animation backwards.</p>
      </Dialog>
    </>
  );
}
