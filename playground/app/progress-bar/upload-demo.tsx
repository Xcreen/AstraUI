"use client";

import { Button, ProgressBar } from "astraui";
import { useState } from "react";

export function UploadDemo() {
  const [percent, setPercent] = useState(20);

  return (
    <>
      <ProgressBar className="w-64" value={percent} aria-label="Upload" />
      <span>{percent}%</span>
      <Button size="small" onClick={() => setPercent((percent + 20) % 120)}>
        Next step
      </Button>
    </>
  );
}
