import { Switch } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";

export const metadata: Metadata = { title: "Switch · AstraUI playground" };

export default function SwitchPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Switch</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="switch" title="Basic">
        <Switch>Dark mode</Switch>
        <Switch defaultChecked>Notifications</Switch>
      </Example>

      <Example page="switch" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="switch" title="Description">
        <Switch description="Saves every change right away.">Autosave</Switch>
      </Example>

      <Example page="switch" title="Error">
        <Switch error="Could not save, try again.">Backup</Switch>
      </Example>

      <Example page="switch" title="Disabled">
        <Switch disabled>Backup</Switch>
        <Switch disabled defaultChecked>
          Updates
        </Switch>
      </Example>

      <Example page="switch" title="Sizes">
        <Switch size="small" defaultChecked>
          Small
        </Switch>
        <Switch defaultChecked>Normal</Switch>
        <Switch size="large" defaultChecked>
          Large
        </Switch>
      </Example>

      <Example page="switch" title="Label elsewhere, right to left">
        <div dir="rtl" className="flex gap-3">
          <label htmlFor="location">Location</label>
          <Switch id="location" defaultChecked />
        </div>
      </Example>

      <Example page="switch" title="Your own classes">
        <Switch
          className="[&_input]:checked:border-amber-300 [&_input]:checked:bg-amber-200 [&_svg]:text-amber-700"
          defaultChecked
        >
          Amber when on
        </Switch>
      </Example>
    </main>
  );
}
