import { Checkbox, CheckboxGroup } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";
import { FormDemo } from "./form-demo";

export const metadata: Metadata = { title: "CheckboxGroup · AstraUI playground" };

export default function CheckboxGroupPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">CheckboxGroup</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="checkbox-group" title="Basic">
        <CheckboxGroup legend="Topics" description="You can change this at any time." defaultValue={["news"]}>
          <Checkbox value="news">News</Checkbox>
          <Checkbox value="offers">Offers</Checkbox>
          <Checkbox value="events">Events</Checkbox>
        </CheckboxGroup>
      </Example>

      <Example page="checkbox-group" title="Controlled and checked together">
        <ControlledDemo />
      </Example>

      <Example page="checkbox-group" title="At least one, in a form">
        <FormDemo />
      </Example>

      <Example page="checkbox-group" title="Invalid">
        <CheckboxGroup legend="Languages" error="Choose at least one language.">
          <Checkbox value="de">German</Checkbox>
          <Checkbox value="en">English</Checkbox>
        </CheckboxGroup>
      </Example>

      <Example page="checkbox-group" title="Disabled">
        <CheckboxGroup disabled legend="Add-ons" defaultValue={["backup"]}>
          <Checkbox value="backup">Backup</Checkbox>
          <Checkbox value="support">Support</Checkbox>
        </CheckboxGroup>
      </Example>

      <Example page="checkbox-group" title="Side by side and small">
        <CheckboxGroup legend="Format" size="small">
          <div className="flex flex-wrap gap-4">
            <Checkbox value="bold">Bold</Checkbox>
            <Checkbox value="italic">Italic</Checkbox>
            <Checkbox value="underline">Underline</Checkbox>
          </div>
        </CheckboxGroup>
      </Example>

      <Example page="checkbox-group" title="Your own classes">
        <CheckboxGroup
          className="gap-1 rounded-content bg-amber-200 p-4 text-amber-950 [&>legend]:float-start [&>legend]:text-amber-950"
          legend="Size"
          defaultValue={["s"]}
        >
          <Checkbox value="s">Small</Checkbox>
          <Checkbox value="l">Large</Checkbox>
        </CheckboxGroup>
      </Example>
    </main>
  );
}
