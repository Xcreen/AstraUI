import { Button } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "../theme-toggle";
import { LoadingDemo } from "./loading-demo";

export const metadata: Metadata = { title: "Button · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-heading-5">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}

export default function ButtonPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Button</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example title="Severity">
        {severities.map((severity) => (
          <Button key={severity ?? "primary"} severity={severity}>
            {severity ?? "primary"}
          </Button>
        ))}
      </Example>

      <Example title="Outlined">
        {severities.map((severity) => (
          <Button key={severity ?? "primary"} severity={severity} variant="outlined">
            {severity ?? "primary"}
          </Button>
        ))}
      </Example>

      <Example title="Text">
        {severities.map((severity) => (
          <Button key={severity ?? "primary"} severity={severity} variant="text">
            {severity ?? "primary"}
          </Button>
        ))}
      </Example>

      <Example title="Raised">
        <Button raised>Filled</Button>
        <Button raised variant="outlined">
          Outlined
        </Button>
        <Button raised variant="text">
          Text
        </Button>
      </Example>

      <Example title="Rounded">
        <Button rounded>Filled</Button>
        <Button rounded variant="outlined">
          Outlined
        </Button>
        <Button rounded variant="text">
          Text
        </Button>
      </Example>

      <Example title="Sizes">
        <Button size="small">Small</Button>
        <Button>Normal</Button>
        <Button size="large">Large</Button>
      </Example>

      <Example title="Icons">
        <Button>
          <Check />
          Before
        </Button>
        <Button>
          After
          <Check />
        </Button>
        <Button className="flex-col">
          <Check />
          Above
        </Button>
      </Example>

      <Example title="Icon only">
        <Button iconOnly size="small" aria-label="Confirm, small">
          <Check />
        </Button>
        <Button iconOnly aria-label="Confirm">
          <Check />
        </Button>
        <Button iconOnly size="large" aria-label="Confirm, large">
          <Check />
        </Button>
        <Button iconOnly rounded severity="success" aria-label="Confirm, rounded">
          <Check />
        </Button>
        <Button iconOnly rounded variant="outlined" aria-label="Confirm, outlined">
          <Check />
        </Button>
        <Button iconOnly rounded variant="text" aria-label="Confirm, text">
          <Check />
        </Button>
      </Example>

      <Example title="Loading">
        <LoadingDemo />
        <Button loading>
          <Check />
          With icon
        </Button>
        <Button loading variant="outlined" severity="secondary">
          Outlined
        </Button>
        <Button loading iconOnly aria-label="Confirm, loading">
          <Check />
        </Button>
      </Example>

      <Example title="Disabled">
        <Button disabled>Filled</Button>
        <Button disabled variant="outlined">
          Outlined
        </Button>
        <Button disabled variant="text">
          Text
        </Button>
        <Button disabled iconOnly aria-label="Confirm, disabled">
          <Check />
        </Button>
      </Example>

      <Example title="Link">
        <Button variant="link">Link look</Button>
        <Button as="a" href="https://github.com/Xcreen/AstraUI" target="_blank" rel="noreferrer">
          External link
        </Button>
        <Button as={Link} href="/" variant="outlined">
          Next.js link
        </Button>
      </Example>

      <Example title="Your own classes">
        <Button className="bg-amber-200">bg-amber-200</Button>
        <Button className="bg-amber-200 hover:bg-amber-300">with its own hover color</Button>
        <Button className="rounded-none px-8 text-lg">rounded-none px-8 text-lg</Button>
      </Example>
    </main>
  );
}
