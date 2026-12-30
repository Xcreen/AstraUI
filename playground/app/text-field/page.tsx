import { TextField } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ValidationDemo } from "./validation-demo";

export const metadata: Metadata = { title: "TextField · AstraUI playground" };

export default function TextFieldPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">TextField</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="text-field" title="Help text and error">
        <TextField
          label="Email"
          type="email"
          defaultValue="ada@"
          description="We only use it for receipts."
          error="Enter a complete email address."
        />
      </Example>

      <Example page="text-field" title="Checked on submit">
        <ValidationDemo />
      </Example>

      <Example page="text-field" title="Required, invalid and disabled">
        <TextField label="Name" required />
        <TextField label="City" invalid />
        <TextField label="Plan" disabled defaultValue="Free" />
      </Example>

      <Example page="text-field" title="Sizes and variant">
        <TextField label="Small" size="small" description="Help text" />
        <TextField label="Normal" description="Help text" />
        <TextField label="Large" size="large" description="Help text" />
        <TextField label="Filled" variant="filled" />
      </Example>

      <Example page="text-field" title="Full width">
        <TextField fluid label="Address" placeholder="Street and number" />
      </Example>

      <Example page="text-field" title="Your own classes">
        <TextField
          className="w-80 [&_input]:bg-amber-200 [&_input]:text-amber-950"
          label="Project"
          defaultValue="Amber"
          description="The input takes the width of the field, and a long help text wraps at the same width."
        />
      </Example>
    </main>
  );
}
