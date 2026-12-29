"use client";

import { Button, Input } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [name, setName] = useState("Ada");

  return (
    <>
      <Input aria-label="Name" value={name} onChange={(event) => setName(event.target.value)} />
      <Button severity="secondary" disabled={!name} onClick={() => setName("")}>
        Clear
      </Button>
      <span>Hello {name || "stranger"}</span>
    </>
  );
}
