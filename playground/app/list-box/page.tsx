import { ListBox } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";

export const metadata: Metadata = { title: "ListBox · AstraUI playground" };

const countries = [
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece", disabled: true },
  { value: "it", label: "Italy" },
];

const sizes = [
  { value: "s", label: "Small shirt" },
  { value: "m", label: "Medium shirt" },
  { value: "l", label: "Large shirt" },
];

export default function ListBoxPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">ListBox</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="list-box" title="Basic">
        <ListBox aria-label="Country" options={countries} defaultValue="de" />
      </Example>

      <Example page="list-box" title="Several options">
        <ListBox multiple aria-label="Countries" options={countries} defaultValue={["at", "fr"]} />
      </Example>

      <Example page="list-box" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="list-box" title="Limited height">
        <ListBox aria-label="Destination" options={countries} className="max-h-32 w-60" />
      </Example>

      <Example page="list-box" title="Sizes">
        <ListBox size="small" aria-label="Small" options={sizes} defaultValue="s" />
        <ListBox aria-label="Normal" options={sizes} defaultValue="m" />
        <ListBox size="large" aria-label="Large" options={sizes} defaultValue="l" />
      </Example>

      <Example page="list-box" title="Disabled">
        <ListBox disabled aria-label="Unavailable sizes" options={sizes} defaultValue="m" />
      </Example>

      <Example page="list-box" title="Your own classes">
        <ListBox
          aria-label="Amber"
          options={sizes}
          defaultValue="m"
          className="border-amber-300 [&>[aria-selected=true]]:bg-amber-200 [&>[aria-selected=true]]:text-amber-950"
        />
      </Example>
    </main>
  );
}
