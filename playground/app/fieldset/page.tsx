import { Button, Checkbox, Fieldset, TextField } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Fieldset · AstraUI playground" };

export default function FieldsetPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Fieldset</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="fieldset" title="Basic">
        <Fieldset legend="Address" description="We send the invoice here.">
          <TextField label="Street" autoComplete="street-address" />
          <TextField label="City" autoComplete="address-level2" />
        </Fieldset>
      </Example>

      <Example page="fieldset" title="Error for the whole group">
        <Fieldset legend="Period" error="The end must be after the start.">
          <TextField label="Start" type="date" defaultValue="2027-02-01" />
          <TextField label="End" type="date" defaultValue="2027-01-01" />
        </Fieldset>
      </Example>

      <Example page="fieldset" title="Disabled">
        <Fieldset disabled legend="Payment" description="Choose a plan first.">
          <TextField label="Card number" />
          <Checkbox>Save for next time</Checkbox>
          <Button>Pay</Button>
        </Fieldset>
      </Example>

      <Example page="fieldset" title="Your own classes">
        <Fieldset
          className="gap-5 rounded-content border border-amber-400 p-4 [&>legend]:px-2 [&>legend]:text-heading-5"
          legend="Profile"
        >
          <TextField label="Name" />
          <TextField label="Nickname" />
        </Fieldset>
      </Example>
    </main>
  );
}
