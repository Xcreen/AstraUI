import { TextArea, TextField } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "TextArea · AstraUI playground" };

export default function TextAreaPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">TextArea</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="text-area" title="Basic">
        <TextArea aria-label="Message" placeholder="Your message" />
      </Example>

      <Example page="text-area" title="With label, help text and error">
        <TextField as={TextArea} label="Bio" rows={4} description="Visible on your profile." />
        <TextField as={TextArea} label="Reason" rows={4} required error="Enter a reason." />
      </Example>

      <Example page="text-area" title="Filled">
        <TextArea variant="filled" aria-label="Note" placeholder="Note" />
      </Example>

      <Example page="text-area" title="Sizes">
        <TextArea size="small" aria-label="Small" placeholder="Small" />
        <TextArea aria-label="Normal" placeholder="Normal" />
        <TextArea size="large" aria-label="Large" placeholder="Large" />
      </Example>

      <Example page="text-area" title="Full width">
        <TextArea fluid rows={3} aria-label="Description" placeholder="Description" />
      </Example>

      <Example page="text-area" title="Invalid, disabled and read-only">
        <TextArea invalid aria-label="Invalid" defaultValue="Invalid" />
        <TextArea disabled aria-label="Disabled" defaultValue="Disabled" />
        <TextArea readOnly aria-label="Read-only" defaultValue="Read-only" />
      </Example>

      <Example page="text-area" title="Your own classes">
        <TextArea className="resize-none bg-amber-200 text-amber-950" aria-label="Fixed" defaultValue="Fixed size" />
        <TextArea className="field-sizing-content w-80" aria-label="Growing" defaultValue="Grows with the text" />
      </Example>
    </main>
  );
}
