"use client";

import { Button, toast } from "astraui";

export function FilledDemo() {
  const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

  return severities.map((severity) => {
    const title = `Filled ${severity ?? "primary"}`;
    return (
      <Button
        key={title}
        severity={severity}
        onClick={() => toast({ title, description: "The severity is the background.", variant: "filled", severity })}
      >
        {title}
      </Button>
    );
  });
}
