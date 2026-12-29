"use client";

import { Alert, Button } from "astraui";
import { useState } from "react";

export function SaveDemo() {
  const [saved, setSaved] = useState(false);

  return (
    <>
      <Button onClick={() => setSaved(!saved)}>{saved ? "Reset" : "Save"}</Button>
      {saved && <Alert severity="success">Your changes are saved.</Alert>}
    </>
  );
}
