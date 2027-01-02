import { Button } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { LoadingDemo } from "./loading-demo";

export const metadata: Metadata = { title: "Button · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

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

      <Example page="button" title="Severity">
        {severities.map((severity) => (
          <Button key={severity ?? "primary"} severity={severity}>
            {severity ?? "primary"}
          </Button>
        ))}
      </Example>

      <Example page="button" title="Outlined">
        {severities.map((severity) => (
          <Button key={severity ?? "primary"} severity={severity} variant="outlined">
            {severity ?? "primary"}
          </Button>
        ))}
      </Example>

      <Example page="button" title="Text">
        {severities.map((severity) => (
          <Button key={severity ?? "primary"} severity={severity} variant="text">
            {severity ?? "primary"}
          </Button>
        ))}
      </Example>

      <Example page="button" title="Raised">
        <Button raised>Filled</Button>
        <Button raised variant="outlined">
          Outlined
        </Button>
        <Button raised variant="text">
          Text
        </Button>
      </Example>

      <Example page="button" title="Full width">
        <div className="w-60">
          <Button fluid>Continue</Button>
        </div>
      </Example>

      <Example page="button" title="Rounded">
        <Button rounded>Filled</Button>
        <Button rounded variant="outlined">
          Outlined
        </Button>
        <Button rounded variant="text">
          Text
        </Button>
      </Example>

      <Example page="button" title="Sizes">
        <Button size="small">Small</Button>
        <Button>Normal</Button>
        <Button size="large">Large</Button>
      </Example>

      <Example page="button" title="Icons">
        <Button>
          <Icon name="check" />
          Before
        </Button>
        <Button>
          After
          <Icon name="check" />
        </Button>
        <Button className="flex-col">
          <Icon name="check" />
          Above
        </Button>
      </Example>

      <Example page="button" title="Icon only">
        <Button iconOnly size="small" aria-label="Confirm, small">
          <Icon name="check" />
        </Button>
        <Button iconOnly aria-label="Confirm">
          <Icon name="check" />
        </Button>
        <Button iconOnly size="large" aria-label="Confirm, large">
          <Icon name="check" />
        </Button>
        <Button iconOnly rounded severity="success" aria-label="Confirm, rounded">
          <Icon name="check" />
        </Button>
        <Button iconOnly rounded variant="outlined" aria-label="Confirm, outlined">
          <Icon name="check" />
        </Button>
        <Button iconOnly rounded variant="text" aria-label="Confirm, text">
          <Icon name="check" />
        </Button>
      </Example>

      <Example page="button" title="Loading">
        <LoadingDemo />
        <Button loading>
          <Icon name="check" />
          With icon
        </Button>
        <Button loading variant="outlined" severity="secondary">
          Outlined
        </Button>
        <Button loading iconOnly aria-label="Confirm, loading">
          <Icon name="check" />
        </Button>
      </Example>

      <Example page="button" title="Disabled">
        <Button disabled>Filled</Button>
        <Button disabled variant="outlined">
          Outlined
        </Button>
        <Button disabled variant="text">
          Text
        </Button>
        <Button disabled iconOnly aria-label="Confirm, disabled">
          <Icon name="check" />
        </Button>
      </Example>

      <Example page="button" title="Link">
        <Button variant="link">Link look</Button>
        <Button as="a" href="https://github.com/Xcreen/AstraUI" target="_blank" rel="noreferrer">
          External link
        </Button>
        <Button as={Link} href="/" variant="outlined">
          Next.js link
        </Button>
      </Example>

      <Example page="button" title="Your own classes">
        <Button className="bg-amber-200 text-amber-950">bg-amber-200</Button>
        <Button className="bg-amber-200 text-amber-950 hover:bg-amber-300">with its own hover color</Button>
        <Button className="rounded-none px-8 text-lg">rounded-none px-8 text-lg</Button>
      </Example>
    </main>
  );
}
