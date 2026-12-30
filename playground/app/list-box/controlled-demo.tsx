"use client";

import { ListBox } from "astraui";
import { useState } from "react";

const views = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

export function ControlledDemo() {
  const [view, setView] = useState("week");

  return (
    <>
      <ListBox aria-label="View" options={views} value={view} onValueChange={setView} />
      <span>View: {view}</span>
    </>
  );
}
