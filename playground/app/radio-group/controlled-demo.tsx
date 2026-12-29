"use client";

import { Radio, RadioGroup } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [shipping, setShipping] = useState("standard");

  return (
    <>
      <RadioGroup legend="Shipping" value={shipping} onValueChange={setShipping}>
        <Radio value="standard">Standard</Radio>
        <Radio value="express">Express</Radio>
      </RadioGroup>
      <span>Arrives {shipping === "express" ? "tomorrow" : "in three days"}</span>
    </>
  );
}
