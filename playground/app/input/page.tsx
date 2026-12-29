import { Button, Input, Label } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";

export const metadata: Metadata = { title: "Input · AstraUI playground" };

export default function InputPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Input</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="input" title="Basic">
        <div className="flex flex-col gap-1">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Enter your name" />
        </div>
      </Example>

      <Example page="input" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="input" title="Filled">
        <Input variant="filled" aria-label="Project" placeholder="Project name" />
      </Example>

      <Example page="input" title="Sizes">
        <Input size="small" aria-label="Small" placeholder="Small" />
        <Input aria-label="Normal" placeholder="Normal" />
        <Input size="large" aria-label="Large" placeholder="Large" />
      </Example>

      <Example page="input" title="Next to a button">
        <Input type="search" aria-label="Search" placeholder="Search" />
        <Button>Search</Button>
      </Example>

      <Example page="input" title="Full width">
        <Input fluid aria-label="Address" placeholder="Street and number" />
      </Example>

      <Example page="input" title="Invalid">
        <Input invalid type="email" aria-label="Email" aria-describedby="email-error" defaultValue="ada@" />
        <span id="email-error" className="text-body-sm text-danger-text">
          Enter a complete email address.
        </span>
      </Example>

      <Example page="input" title="Disabled and read-only">
        <Input disabled aria-label="Plan" defaultValue="Disabled" />
        <Input readOnly aria-label="Customer number" defaultValue="Read-only" />
      </Example>

      <Example page="input" title="Types">
        <Input type="password" aria-label="Password" placeholder="Password" />
        <Input type="number" aria-label="Age" placeholder="Age" min={0} />
        <Input type="date" aria-label="Birthday" />
        <Input type="file" aria-label="Photo" />
      </Example>

      <Example page="input" title="Your own classes">
        <Input className="w-80 rounded-pill bg-amber-200 text-amber-950" aria-label="Amber" defaultValue="Amber" />
      </Example>
    </main>
  );
}
