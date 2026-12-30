import { Checkbox, FieldError, Input, Label } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ValidationDemo } from "./validation-demo";

export const metadata: Metadata = { title: "FieldError · AstraUI playground" };

export default function FieldErrorPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">FieldError</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="field-error" title="Basic">
        <div className="flex flex-col gap-1">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" invalid aria-describedby="email-error" defaultValue="ada@" />
          <FieldError id="email-error">Enter a complete email address.</FieldError>
        </div>
      </Example>

      <Example page="field-error" title="Announced when it appears">
        <ValidationDemo />
      </Example>

      <Example page="field-error" title="For a group">
        <div role="group" aria-label="Contact" aria-describedby="contact-error" className="flex flex-col gap-1">
          <Checkbox invalid>Email</Checkbox>
          <Checkbox invalid>Phone</Checkbox>
          <FieldError id="contact-error">Choose at least one.</FieldError>
        </div>
      </Example>

      <Example page="field-error" title="Your own classes">
        <FieldError className="rounded-control bg-amber-200 px-2 text-amber-950">The server did not answer.</FieldError>
      </Example>
    </main>
  );
}
