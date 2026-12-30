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
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Edit name"
        actions={
          <>
            <Button severity="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="name-form">
              Save
            </Button>
          </>
        }
      >
        <form
          id="name-form"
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
        </form>
      </Dialog>
    </>
  );
}
