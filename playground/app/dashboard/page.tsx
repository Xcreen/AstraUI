import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { Dashboard } from "./dashboard";

export const metadata: Metadata = { title: "Dashboard · AstraUI playground" };

export default function DashboardPage() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">Dashboard</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="dashboard" title="Online shop">
        <Dashboard />
      </Example>
    </main>
  );
}
