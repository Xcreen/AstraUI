"use client";

import { Pagination } from "astraui";
import { useState } from "react";

export function SelectDemo() {
  const [page, setPage] = useState(1);

  return <Pagination variant="select" page={page} pageCount={20} onPageChange={setPage} aria-label="Invoices" />;
}
