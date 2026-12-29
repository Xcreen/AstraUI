"use client";

import { ToggleButton } from "astraui";
import { useState } from "react";
import { Icon } from "../demo-icon";

export function ControlledDemo() {
  const [muted, setMuted] = useState(false);

  return (
    <>
      <ToggleButton pressed={muted} onPressedChange={setMuted}>
        <Icon name={muted ? "close" : "check"} />
        Mute
      </ToggleButton>
      <span>Sound is {muted ? "off" : "on"}</span>
    </>
  );
}
