import { Breadcrumb, BreadcrumbItem } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Breadcrumb · AstraUI playground" };

export default function BreadcrumbPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">Breadcrumb</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="breadcrumb" title="Path to the current page">
        <Breadcrumb>
          <BreadcrumbItem as={Link} href="/">
            Home
          </BreadcrumbItem>
          <BreadcrumbItem as={Link} href="/breadcrumb?shop">
            Shop
          </BreadcrumbItem>
          <BreadcrumbItem>Sneakers</BreadcrumbItem>
        </Breadcrumb>
      </Example>

      <Example page="breadcrumb" title="Level without a page">
        <Breadcrumb aria-label="Breadcrumb, level without a page">
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem aria-current={undefined} className="font-normal text-content-muted">
            Archive
          </BreadcrumbItem>
          <BreadcrumbItem href="/breadcrumb?2025">2025</BreadcrumbItem>
          <BreadcrumbItem>December</BreadcrumbItem>
        </Breadcrumb>
      </Example>

      <Example page="breadcrumb" title="Long path">
        <Breadcrumb aria-label="Breadcrumb, long path">
          <BreadcrumbItem href="/">Home</BreadcrumbItem>
          <BreadcrumbItem href="/breadcrumb?docs">Documentation</BreadcrumbItem>
          <BreadcrumbItem href="/breadcrumb?components">Components</BreadcrumbItem>
          <BreadcrumbItem href="/breadcrumb?navigation">Navigation</BreadcrumbItem>
          <BreadcrumbItem>Show the path to the current page</BreadcrumbItem>
        </Breadcrumb>
      </Example>
    </main>
  );
}
