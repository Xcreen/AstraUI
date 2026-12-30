import { Description, Input, Label } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Description · AstraUI playground" };

export default function DescriptionPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Description</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="description" title="Basic">
        <div className="flex flex-col gap-1">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" aria-describedby="email-help" />
          <Description id="email-help">We only use it for receipts.</Description>
        </div>
      </Example>

      <Example page="description" title="Your own classes">
        <div className="flex flex-col gap-1">
          <Label htmlFor="nickname">Nickname</Label>
          <Input id="nickname" aria-describedby="nickname-help" />
          <Description id="nickname-help" className="text-amber-700 italic">
            Visible to everyone
          </Description>
        </div>
      </Example>
    </main>
  );
}
