import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { FormDemo } from "./form-demo";

export const metadata: Metadata = { title: "Form · AstraUI playground" };

export default function FormPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Form</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="form" title="All fields together">
        <FormDemo />
      </Example>
    </main>
  );
}
