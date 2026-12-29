"use client";

import { Switch } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [online, setOnline] = useState(true);

  return (
    <>
      <Switch checked={online} onCheckedChange={setOnline}>
        Show when I am online
      </Switch>
      <span>Others see you as {online ? "online" : "away"}</span>
    </>
  );
}
