"use client";

import { ToggleButton, ToggleButtonGroup } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [plan, setPlan] = useState<string | null>("monthly");

  return (
    <>
      <ToggleButtonGroup value={plan} onValueChange={setPlan} aria-label="Plan">
        <ToggleButton value="monthly">Monthly</ToggleButton>
        <ToggleButton value="yearly">Yearly</ToggleButton>
      </ToggleButtonGroup>
      <span>Plan: {plan ?? "none"}</span>
    </>
  );
}
