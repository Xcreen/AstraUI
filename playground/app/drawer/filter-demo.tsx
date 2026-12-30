"use client";

import { Button, Checkbox, Drawer } from "astraui";
import { useState } from "react";

export function FilterDemo() {
  const [open, setOpen] = useState(false);
  const [inStock, setInStock] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Filter</Button>
      <span>{inStock ? "Only products in stock" : "All products"}</span>
      <Drawer open={open} onOpenChange={setOpen} position="right" title="Filter" actions={<Button onClick={() => setOpen(false)}>Done</Button>}>
        <Checkbox checked={inStock} onCheckedChange={setInStock}>
          In stock
        </Checkbox>
      </Drawer>
    </>
  );
}
