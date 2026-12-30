"use client";

import { Button, Drawer } from "astraui";
import Link from "next/link";
import { useState } from "react";

export function NavigationDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Menu</Button>
      <Drawer open={open} onOpenChange={setOpen} title="Menu">
        <nav aria-label="Main" className="flex flex-col items-start gap-2">
          <Button as={Link} href="/" variant="link">
            Start page
          </Button>
          <Button as={Link} href="/dialog" variant="link">
            Dialog
          </Button>
        </nav>
      </Drawer>
    </>
  );
}
