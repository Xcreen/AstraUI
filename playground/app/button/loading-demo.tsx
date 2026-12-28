"use client";

import { Button } from "astraui";
import { useState } from "react";

export function LoadingDemo() {
  const [loading, setLoading] = useState(false);

  function load() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  return (
    <Button loading={loading} onClick={load}>
      {loading ? "Saving…" : "Save"}
    </Button>
  );
}
