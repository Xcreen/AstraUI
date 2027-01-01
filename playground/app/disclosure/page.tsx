import { Disclosure } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";

export const metadata: Metadata = { title: "Disclosure · AstraUI playground" };

export default function DisclosurePage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">Disclosure</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="disclosure" title="Closed at the start">
        <Disclosure title="How long does shipping take?" className="w-full">
          Two to three working days.
        </Disclosure>
      </Example>

      <Example page="disclosure" title="Open at the start">
        <Disclosure title="Can I return an item?" defaultOpen className="w-full">
          Yes, within 30 days.
        </Disclosure>
      </Example>

      <Example page="disclosure" title="With a heading">
        <Disclosure title={<h3>Payment</h3>} className="w-full">
          Card, bank transfer or invoice.
        </Disclosure>
      </Example>

      <Example page="disclosure" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="disclosure" title="Animations">
        {(["fade", "slide", "spring", "reveal", "none"] as const).map((animation) => (
          <Disclosure key={animation} title={animation} animation={animation} className="w-full">
            Opens and closes with this animation.
          </Disclosure>
        ))}
      </Example>
    </main>
  );
}
