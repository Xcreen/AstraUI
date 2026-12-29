"use client";

import { Button, Select } from "astraui";
import { useState } from "react";

const languages = [
  { value: "en", label: "English" },
  { value: "de", label: "German" },
  { value: "it", label: "Italian" },
];

export function ControlledDemo() {
  const [spoken, setSpoken] = useState(["en"]);

  return (
    <>
      <Select multiple aria-label="Languages" options={languages} value={spoken} onValueChange={setSpoken} />
      <Button severity="secondary" onClick={() => setSpoken([])}>
        Clear
      </Button>
      <span>{spoken.length} selected</span>
    </>
  );
}
