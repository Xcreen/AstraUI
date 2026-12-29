"use client";

import { Checkbox } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [muted, setMuted] = useState(false);

  return (
    <>
      <Checkbox checked={muted} onCheckedChange={setMuted}>
        Mute
      </Checkbox>
      <span>Sound is {muted ? "off" : "on"}</span>
    </>
  );
}
