import { Label, ProgressBar } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { UploadDemo } from "./upload-demo";

export const metadata: Metadata = { title: "ProgressBar · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

export default function ProgressBarPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">ProgressBar</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="progress-bar" title="With a value">
        <Label htmlFor="storage">Storage</Label>
        <ProgressBar id="storage" value={40} />
        <ProgressBar aria-label="Steps" value={3} max={4} />
      </Example>

      <Example page="progress-bar" title="Unknown duration">
        <ProgressBar aria-label="Searching" />
      </Example>

      <Example page="progress-bar" title="Changing value">
        <UploadDemo />
      </Example>

      <Example page="progress-bar" title="Severity">
        {severities.map((severity) => (
          <ProgressBar key={severity ?? "primary"} severity={severity} value={60} aria-label={severity ?? "primary"} />
        ))}
      </Example>

      <Example page="progress-bar" title="Sizes">
        <ProgressBar size="small" value={60} aria-label="Small" />
        <ProgressBar value={60} aria-label="Normal" />
        <ProgressBar size="large" value={60} aria-label="Large" />
      </Example>

      <Example page="progress-bar" title="Your own classes">
        <ProgressBar className="w-64 rounded-none bg-amber-200 text-amber-600" value={60} aria-label="Amber" />
      </Example>
    </main>
  );
}
