"use client";

import { Button, Dialog, Input, Label } from "astraui";
import { useState } from "react";

export function FormDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Ada");

  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit name</Button>
      <span>Hello {name}</span>
      <Dialog open={open} onOpenChange={setOpen} title="Edit name">
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setName(String(new FormData(event.currentTarget).get("name")));
            setOpen(false);
          }}
        >
          <div className="flex flex-col gap-1">
            <Label htmlFor="dialog-name">Name</Label>
            <Input id="dialog-name" name="name" defaultValue={name} required autoFocus />
          </div>
          <div className="flex justify-end gap-2">
            <Button severity="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}
