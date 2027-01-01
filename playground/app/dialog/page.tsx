import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { AnimationDemo } from "./animation-demo";
import { BasicDemo } from "./basic-demo";
import { ClassesDemo } from "./classes-demo";
import { ConfirmDemo } from "./confirm-demo";
import { FormDemo } from "./form-demo";
import { LongDemo } from "./long-demo";
import { OverlaysDemo } from "./overlays-demo";

export const metadata: Metadata = { title: "Dialog · AstraUI playground" };

export default function DialogPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Dialog</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="dialog" title="Basic">
        <BasicDemo />
      </Example>

      <Example page="dialog" title="Form with start focus">
        <FormDemo />
      </Example>

      <Example page="dialog" title="Dialog in a dialog">
        <ConfirmDemo />
      </Example>

      <Example page="dialog" title="Opened from a menu, with other overlays inside">
        <OverlaysDemo />
      </Example>

      <Example page="dialog" title="Long content, closes on a click outside">
        <LongDemo />
      </Example>

      <Example page="dialog" title="Animations">
        <AnimationDemo />
      </Example>

      <Example page="dialog" title="Your own classes">
        <ClassesDemo />
      </Example>
    </main>
  );
}
