import { Accordion, Disclosure } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Accordion · AstraUI playground" };

export default function AccordionPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">Accordion</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="accordion" title="One open section">
        <Accordion className="w-full">
          <Disclosure title="How long does shipping take?" defaultOpen>
            Two to three working days.
          </Disclosure>
          <Disclosure title="Can I return an item?">Yes, within 30 days.</Disclosure>
          <Disclosure title="How can I pay?">Card, bank transfer or invoice.</Disclosure>
        </Accordion>
      </Example>

      <Example page="accordion" title="Several open sections">
        <Accordion multiple className="w-full">
          <Disclosure title="Profile" defaultOpen>
            Name, picture and language.
          </Disclosure>
          <Disclosure title="Notifications" defaultOpen>
            Email and push messages.
          </Disclosure>
          <Disclosure title="Security">Password and devices.</Disclosure>
        </Accordion>
      </Example>

      <Example page="accordion" title="Animations">
        {(["fade", "slide", "spring", "reveal", "none"] as const).map((animation) => (
          <Accordion key={animation} id={animation} animation={animation} className="w-full">
            <Disclosure title={`${animation}: first section`} defaultOpen>
              <p>Opens and closes with this animation.</p>
              <p>The sections below move along with it.</p>
            </Disclosure>
            <Disclosure title={`${animation}: second section`}>
              <p>Opening this one closes the other one.</p>
              <p>Both move at the same time.</p>
            </Disclosure>
          </Accordion>
        ))}
      </Example>
    </main>
  );
}
