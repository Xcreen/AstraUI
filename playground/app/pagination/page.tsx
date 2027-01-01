import { Pagination } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";
import { SelectDemo } from "./select-demo";
import { ServerDemo } from "./server-demo";

export const metadata: Metadata = { title: "Pagination · AstraUI playground" };

export default function PaginationPage({ searchParams }: PageProps<"/pagination">) {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">Pagination</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="pagination" title="With a handler">
        <ControlledDemo />
      </Example>

      <Example page="pagination" title="With links, for data from the server">
        <ServerDemo searchParams={searchParams} />
      </Example>

      <Example page="pagination" title="Pages in a select">
        <SelectDemo />
      </Example>

      <Example page="pagination" title="Sizes">
        <Pagination page={2} pageCount={5} getHref={(page) => `#small-${page}`} size="small" aria-label="Small" />
        <Pagination page={2} pageCount={5} getHref={(page) => `#normal-${page}`} aria-label="Normal" />
        <Pagination page={2} pageCount={5} getHref={(page) => `#large-${page}`} size="large" aria-label="Large" />
      </Example>
    </main>
  );
}
