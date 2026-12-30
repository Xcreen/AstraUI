"use client";

import { Button, InputGroup } from "astraui";
import { useState } from "react";

export function CopyDemo() {
  const link = "https://example.com/invite";
  const [copied, setCopied] = useState(false);

  return (
    <InputGroup
      readOnly
      aria-label="Invite link"
      value={link}
      after={
        <Button
          severity="secondary"
          onClick={async () => {
            await navigator.clipboard.writeText(link);
            setCopied(true);
          }}
        >
          {copied ? "Copied" : "Copy"}
        </Button>
      }
    />
  );
}
