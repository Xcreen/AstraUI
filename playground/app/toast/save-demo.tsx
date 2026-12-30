"use client";

import { Button, toast } from "astraui";

export function SaveDemo() {
  return <Button onClick={() => toast({ title: "Saved", description: "Your changes are online." })}>Save</Button>;
}
