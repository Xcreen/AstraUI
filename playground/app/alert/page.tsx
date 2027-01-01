import { Alert } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { CloseDemo } from "./close-demo";
import { SaveDemo } from "./save-demo";

export const metadata: Metadata = { title: "Alert · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

export default function AlertPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Alert</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="alert" title="Severity">
        {severities.map((severity) => (
          <Alert key={severity ?? "primary"} severity={severity} role="note" className="w-full">
            This is a message with the severity {severity ?? "primary"}.
          </Alert>
        ))}
      </Example>

      <Example page="alert" title="After an action">
        <SaveDemo />
      </Example>

      <Example page="alert" title="Closable">
        <CloseDemo />
      </Example>

      <Example page="alert" title="Several lines">
        <Alert severity="danger" role="note">
          <strong>Payment failed.</strong>
          <p>
            Check your card number or <a href="#" className="underline">choose another payment method</a>.
          </p>
        </Alert>
      </Example>

      <Example page="alert" title="Icon">
        <Alert role="note" icon={<Icon name="heart" />}>
          Your own icon
        </Alert>
        <Alert role="note" icon={null}>
          No icon
        </Alert>
      </Example>

      <Example page="alert" title="Your own classes">
        <Alert role="note" className="rounded-none border-0 border-s-4">
          A bar at the start instead of a frame.
        </Alert>
      </Example>
    </main>
  );
}
