import { Chip } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { RemoveDemo } from "./remove-demo";

export const metadata: Metadata = { title: "Chip · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

export default function ChipPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Chip</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="chip" title="Severity">
        {severities.map((severity) => (
          <Chip key={severity ?? "primary"} severity={severity}>
            {severity ?? "primary"}
          </Chip>
        ))}
      </Example>

      <Example page="chip" title="Outlined">
        {severities.map((severity) => (
          <Chip key={severity ?? "primary"} severity={severity} variant="outlined">
            {severity ?? "primary"}
          </Chip>
        ))}
      </Example>

      <Example page="chip" title="Removable">
        <RemoveDemo />
      </Example>

      <Example page="chip" title="Rounded">
        <Chip rounded>Filled</Chip>
        <Chip rounded variant="outlined">
          Outlined
        </Chip>
      </Example>

      <Example page="chip" title="Icon">
        <Chip severity="success">
          <Icon name="check" />
          Paid
        </Chip>
      </Example>

      <Example page="chip" title="Sizes">
        <Chip size="small">Small</Chip>
        <Chip>Normal</Chip>
        <Chip size="large">Large</Chip>
      </Example>

      <Example page="chip" title="Your own classes">
        <Chip className="bg-amber-200 text-amber-950">bg-amber-200</Chip>
        <Chip className="rounded-none px-6">rounded-none px-6</Chip>
      </Example>
    </main>
  );
}
