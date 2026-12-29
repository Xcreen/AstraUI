"use client";

import { Pagination } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [page, setPage] = useState(1);

  return <Pagination page={page} pageCount={20} onPageChange={setPage} aria-label="Photos" />;
}
