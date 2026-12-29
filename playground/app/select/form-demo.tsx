"use client";

import { Button, Label, Select } from "astraui";
import { useState } from "react";

const plans = [
  { value: "free", label: "Free" },
  { value: "team", label: "Team" },
];

export function FormDemo() {
  const [sent, setSent] = useState("");

  return (
    <form action={(data) => setSent(`Sent: ${data.get("plan")}`)} className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-1">
        <Label htmlFor="plan">Plan</Label>
        <Select required id="plan" name="plan" options={plans} placeholder="Choose a plan" />
      </div>
      <Button type="submit">Send</Button>
      <Button type="reset" severity="secondary">
        Reset
      </Button>
      <output>{sent}</output>
    </form>
  );
}
