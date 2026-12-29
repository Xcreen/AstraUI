import { Spinner } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Spinner · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

export default function SpinnerPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Spinner</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="spinner" title="Severity">
        {severities.map((severity) => (
          <Spinner key={severity ?? "primary"} severity={severity} />
        ))}
      </Example>

      <Example page="spinner" title="Sizes">
        <Spinner size="small" />
        <Spinner />
        <Spinner size="large" />
      </Example>

      <Example page="spinner" title="Text for screen readers">
        <Spinner label="Loading orders" />
      </Example>

      <Example page="spinner" title="Next to a visible text">
        <p role="status" className="flex items-center gap-2">
          <Spinner size="small" aria-hidden />
          Loading orders…
        </p>
      </Example>

      <Example page="spinner" title="Your own classes">
        <Spinner className="size-12 text-amber-600" />
      </Example>
    </main>
  );
}
