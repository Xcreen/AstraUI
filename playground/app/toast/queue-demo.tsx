"use client";

import { Button, toast } from "astraui";

export function QueueDemo() {
  function showFive() {
    for (const number of [1, 2, 3, 4, 5]) toast({ title: `Message ${number} of 5`, duration: 2000 });
  }

  return <Button onClick={showFive}>Show five messages</Button>;
}
