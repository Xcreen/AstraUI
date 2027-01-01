"use client";

import { Button, Drawer } from "astraui";
import { useState } from "react";

export function AnimationDemo() {
  const [open, setOpen] = useState(false);
  const [animation, setAnimation] = useState<"fade" | "slide" | "reveal" | "none">();

  return (
    <>
      {(["fade", "slide", "reveal", "none"] as const).map((name) => (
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
      <Drawer open={open} onOpenChange={setOpen} animation={animation} position="right" title={`Animation: ${animation}`}>
        <p>Close it to see the animation backwards.</p>
      </Drawer>
    </>
  );
}
