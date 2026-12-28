"use client";

import { Button } from "astraui";
import { useState } from "react";

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden className="animate-spin">
      <path d="M21 12a9 9 0 1 1-6.2-8.6" strokeLinecap="round" />
    </svg>
  );
}

export function LoadingDemo() {
  const [loading, setLoading] = useState(false);

  function load() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  return (
    // Unlike disabled, aria-disabled keeps the keyboard focus on the button.
    <Button aria-disabled={loading} onClick={loading ? undefined : load}>
      {loading && <Spinner />}
      {loading ? "Saving…" : "Save"}
    </Button>
  );
}
