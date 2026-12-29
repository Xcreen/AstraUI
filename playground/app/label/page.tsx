import { Input, Label } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Label · AstraUI playground" };

export default function LabelPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Label</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="label" title="Basic">
        <div className="flex flex-col gap-1">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Enter your name" />
        </div>
      </Example>

      <Example page="label" title="Next to the input">
        <Label htmlFor="city">City</Label>
        <Input id="city" />
      </Example>

      <Example page="label" title="Required">
        <div className="flex flex-col gap-1">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required />
        </div>
      </Example>

      <Example page="label" title="Invalid">
        <div className="flex flex-col gap-1">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" invalid aria-describedby="password-error" defaultValue="1234" />
          <span id="password-error" className="text-body-sm text-danger-text">
            Use at least 8 characters.
          </span>
        </div>
      </Example>

      <Example page="label" title="Disabled">
        <div className="flex flex-col gap-1">
          <Label htmlFor="plan">Plan</Label>
          <Input id="plan" disabled defaultValue="Free" />
        </div>
      </Example>

      <Example page="label" title="Your own classes">
        <div className="flex flex-col gap-1">
          <Label htmlFor="nickname" className="text-amber-700 after:content-none">
            Nickname without an asterisk
          </Label>
          <Input id="nickname" required />
        </div>
      </Example>
    </main>
  );
}
