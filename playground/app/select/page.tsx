import { Label, Select } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";
import { DialogDemo } from "./dialog-demo";
import { FormDemo } from "./form-demo";

export const metadata: Metadata = { title: "Select · AstraUI playground" };

const countries = [
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece", disabled: true },
  { value: "it", label: "Italy" },
];

const months = Array.from({ length: 12 }, (_, month) => ({
  value: String(month + 1),
  label: new Date(2000, month).toLocaleString("en", { month: "long" }),
}));

const timeZones = Intl.supportedValuesOf("timeZone").map((zone) => ({ value: zone, label: zone }));

export default function SelectPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Select</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="select" title="Basic">
        <div className="flex flex-col gap-1">
          <Label htmlFor="country">Country</Label>
          <Select id="country" options={countries} placeholder="Choose a country" />
        </div>
      </Example>

      <Example page="select" title="Several options, controlled">
        <ControlledDemo />
      </Example>

      <Example page="select" title="Long list">
        <Select aria-label="Month" options={months} defaultValue="12" />
      </Example>

      <Example page="select" title="With a search field">
        <Select filter aria-label="Time zone" options={timeZones} placeholder="Choose a time zone" />
        <Select
          filter
          multiple
          filterPlaceholder="Search countries"
          emptyMessage="No such country"
          aria-label="Destinations"
          options={countries}
          placeholder="Destinations"
        />
      </Example>

      <Example page="select" title="In a form">
        <FormDemo />
      </Example>

      <Example page="select" title="In a dialog">
        <DialogDemo />
      </Example>

      <Example page="select" title="Sizes and filled">
        <Select size="small" aria-label="Small" options={countries} defaultValue="at" />
        <Select aria-label="Normal" options={countries} defaultValue="at" />
        <Select size="large" aria-label="Large" options={countries} defaultValue="at" />
        <Select variant="filled" aria-label="Filled" options={countries} placeholder="Filled" />
      </Example>

      <Example page="select" title="Invalid and disabled">
        <Select invalid aria-label="Invalid" options={countries} placeholder="Invalid" />
        <Select disabled aria-label="Disabled" options={countries} defaultValue="de" />
      </Example>

      <Example page="select" title="Full width">
        <Select fluid aria-label="Full width" options={countries} placeholder="Full width" />
      </Example>

      <Example page="select" title="Animations">
        {(["fade", "slide", "spring", "reveal", "none"] as const).map((animation) => (
          <Select
            key={animation}
            aria-label={animation}
            options={countries}
            placeholder={animation}
            animation={animation}
          />
        ))}
      </Example>

      <Example page="select" title="Your own classes">
        <Select
          aria-label="Amber"
          options={countries}
          defaultValue="it"
          className="w-60 rounded-pill bg-amber-200 text-amber-950"
        />
      </Example>
    </main>
  );
}
