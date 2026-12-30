"use client";

import { ComboBox } from "astraui";
import { useState } from "react";

const tags = [
  { value: "bug", label: "Bug" },
  { value: "docs", label: "Docs" },
  { value: "design", label: "Design" },
];

export function CustomDemo() {
  const [tag, setTag] = useState<string | null>("docs");

  return (
    <>
      <ComboBox allowCustom aria-label="Tag" options={tags} value={tag} onValueChange={setTag} />
      <span>Tag: {tag ?? "none"}</span>
    </>
  );
}
