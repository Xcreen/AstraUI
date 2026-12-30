"use client";

import { Button, toast } from "astraui";

export function SeverityDemo() {
  const severities = ["secondary", "success", "info", "warn", "danger", "contrast"] as const;

  return severities.map((severity) => (
    <Button
      key={severity}
      severity={severity}
      onClick={() => toast({ title: severity, description: `A message with the severity ${severity}.`, severity })}
    >
      {severity}
    </Button>
  ));
}
