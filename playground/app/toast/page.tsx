import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { DialogDemo } from "./dialog-demo";
import { FilledDemo } from "./filled-demo";
import { QueueDemo } from "./queue-demo";
import { SaveDemo } from "./save-demo";
import { SeverityDemo } from "./severity-demo";
import { ToasterDemo } from "./toaster-demo";
import { UndoDemo } from "./undo-demo";

export const metadata: Metadata = { title: "Toast · AstraUI playground" };

export default function ToastPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Toast</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="toast" title="One Toaster in the page, with position and duration">
        <ToasterDemo />
      </Example>

      <Example page="toast" title="Basic">
        <SaveDemo />
      </Example>

      <Example page="toast" title="Severities">
        <SeverityDemo />
      </Example>

      <Example page="toast" title="Filled">
        <FilledDemo />
      </Example>

      <Example page="toast" title="Queue">
        <QueueDemo />
      </Example>

      <Example page="toast" title="Stays until closed, with an action">
        <UndoDemo />
      </Example>

      <Example page="toast" title="From a dialog">
        <DialogDemo />
      </Example>
    </main>
  );
}
