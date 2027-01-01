import { ComboBox, Label } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { AsyncDemo } from "./async-demo";
import { CustomDemo } from "./custom-demo";
import { DialogDemo } from "./dialog-demo";

export const metadata: Metadata = { title: "ComboBox · AstraUI playground" };

const countries = [
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece", disabled: true },
  { value: "it", label: "Italy" },
];

export default function ComboBoxPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">ComboBox</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="combo-box" title="Basic">
        <div className="flex flex-col gap-1">
          <Label htmlFor="country">Country</Label>
          <ComboBox id="country" options={countries} placeholder="Type a country" />
        </div>
      </Example>

      <Example page="combo-box" title="Free text">
        <CustomDemo />
      </Example>

      <Example page="combo-box" title="Options from a server">
        <AsyncDemo />
      </Example>

      <Example page="combo-box" title="In a dialog">
        <DialogDemo />
      </Example>

      <Example page="combo-box" title="Sizes and filled">
        <ComboBox size="small" aria-label="Small" options={countries} defaultValue="at" />
        <ComboBox aria-label="Normal" options={countries} defaultValue="at" />
        <ComboBox size="large" aria-label="Large" options={countries} defaultValue="at" />
        <ComboBox variant="filled" aria-label="Filled" options={countries} placeholder="Filled" />
      </Example>

      <Example page="combo-box" title="Invalid and disabled">
        <ComboBox invalid aria-label="Invalid" options={countries} placeholder="Invalid" />
        <ComboBox disabled aria-label="Disabled" options={countries} defaultValue="de" />
      </Example>

      <Example page="combo-box" title="Animations">
        {(["fade", "slide", "spring", "reveal", "none"] as const).map((animation) => (
          <ComboBox
            key={animation}
            aria-label={animation}
            options={countries}
            placeholder={animation}
            animation={animation}
          />
        ))}
      </Example>

      <Example page="combo-box" title="Your own classes">
        <ComboBox
          aria-label="Amber"
          options={countries}
          defaultValue="it"
          className="w-60 rounded-pill bg-amber-200 text-amber-950"
        />
      </Example>
    </main>
  );
}
