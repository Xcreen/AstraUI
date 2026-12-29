import { Button, InputGroup, TextField } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { CopyDemo } from "./copy-demo";

export const metadata: Metadata = { title: "InputGroup · AstraUI playground" };

export default function InputGroupPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">InputGroup</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="input-group" title="Text">
        <InputGroup after="€" type="number" aria-label="Price in euros" defaultValue={20} />
        <InputGroup before="https://" after=".com" aria-label="Domain ending in .com" defaultValue="example" />
      </Example>

      <Example page="input-group" title="Icon">
        <InputGroup before={<Icon name="heart" />} aria-label="Favorite color" />
      </Example>

      <Example page="input-group" title="Button">
        <CopyDemo />
        <InputGroup before="#" after={<Button>Add</Button>} aria-label="Topic" placeholder="Topic" />
      </Example>

      <Example page="input-group" title="With label, help text and error">
        <TextField
          as={InputGroup}
          label="Budget in euros"
          after="€"
          type="number"
          required
          description="Per month, without tax."
        />
        <TextField as={InputGroup} label="Website" before="https://" error="Enter an address." />
        <TextField as={InputGroup} label="Discount in percent" after="%" disabled defaultValue="10" />
      </Example>

      <Example page="input-group" title="Sizes">
        <InputGroup size="small" before="@" after={<Button size="small">Add</Button>} aria-label="Small" />
        <InputGroup before="@" after={<Button>Add</Button>} aria-label="Normal" />
        <InputGroup size="large" before="@" after={<Button size="large">Add</Button>} aria-label="Large" />
      </Example>

      <Example page="input-group" title="Full width">
        <InputGroup fluid type="search" after={<Button>Search</Button>} aria-label="Search" placeholder="Search" />
      </Example>

      <Example page="input-group" title="Your own classes">
        <InputGroup
          className="w-80 *:border-amber-400 [&>span]:bg-amber-200 [&>span]:text-amber-950"
          before="@"
          aria-label="User name"
        />
      </Example>
    </main>
  );
}
