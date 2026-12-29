import { ToggleButton } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";

export const metadata: Metadata = { title: "ToggleButton · AstraUI playground" };

export default function ToggleButtonPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">ToggleButton</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="toggle-button" title="Basic">
        <ToggleButton>Like</ToggleButton>
        <ToggleButton defaultPressed>Pressed at the start</ToggleButton>
      </Example>

      <Example page="toggle-button" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="toggle-button" title="Variants">
        <ToggleButton>Filled</ToggleButton>
        <ToggleButton variant="outlined">Outlined</ToggleButton>
        <ToggleButton variant="text">Text</ToggleButton>
      </Example>

      <Example page="toggle-button" title="Raised and rounded">
        <ToggleButton raised>Raised</ToggleButton>
        <ToggleButton rounded>Rounded</ToggleButton>
      </Example>

      <Example page="toggle-button" title="Sizes">
        <ToggleButton size="small">Small</ToggleButton>
        <ToggleButton>Normal</ToggleButton>
        <ToggleButton size="large">Large</ToggleButton>
      </Example>

      <Example page="toggle-button" title="Icons">
        <ToggleButton>
          <Icon name="heart" />
          Like
        </ToggleButton>
        <ToggleButton iconOnly size="small" aria-label="Like, small">
          <Icon name="heart" />
        </ToggleButton>
        <ToggleButton iconOnly aria-label="Like">
          <Icon name="heart" />
        </ToggleButton>
        <ToggleButton iconOnly size="large" aria-label="Like, large">
          <Icon name="heart" />
        </ToggleButton>
        <ToggleButton iconOnly rounded variant="text" aria-label="Like, text">
          <Icon name="heart" />
        </ToggleButton>
      </Example>

      <Example page="toggle-button" title="Disabled">
        <ToggleButton disabled>Not pressed</ToggleButton>
        <ToggleButton disabled defaultPressed>
          Pressed
        </ToggleButton>
        <ToggleButton aria-disabled="true">Focusable but disabled</ToggleButton>
      </Example>

      <Example page="toggle-button" title="Your own classes">
        <ToggleButton className="aria-pressed:bg-amber-200 aria-pressed:text-amber-950">Amber when pressed</ToggleButton>
        <ToggleButton className="w-full">Full width</ToggleButton>
      </Example>
    </main>
  );
}
