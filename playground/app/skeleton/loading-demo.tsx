"use client";

import { Button, Skeleton } from "astraui";
import { useState } from "react";

export function LoadingDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <div aria-busy={loading} className="flex w-full max-w-md items-center gap-3">
        {loading ? <Skeleton rounded className="size-12" /> : <div className="size-12 rounded-pill bg-primary" />}
        <div className="flex-1">{loading ? <Skeleton /> : "Ada Lovelace"}</div>
      </div>
      <Button variant="text" onClick={() => setLoading(!loading)}>
        {loading ? "Show content" : "Load again"}
      </Button>
    </>
  );
}
