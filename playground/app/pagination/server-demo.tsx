import { Pagination } from "astraui";
import Link from "next/link";

export async function ServerDemo({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  const page = Number((await searchParams).page) || 1;

  return (
    <div>
      <p className="mb-3">
        Orders {page * 10 - 9} to {page * 10}
      </p>
      <Pagination page={page} pageCount={12} getHref={(target) => `?page=${target}`} as={Link} aria-label="Orders" />
    </div>
  );
}
