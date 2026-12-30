import { Radio, RadioGroup } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";
import { FormDemo } from "./form-demo";

export const metadata: Metadata = { title: "RadioGroup · AstraUI playground" };

export default function RadioGroupPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">RadioGroup</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="radio-group" title="Basic">
        <RadioGroup legend="Plan" description="You can change it every month." defaultValue="free">
          <Radio value="free">Free</Radio>
          <Radio value="team">Team</Radio>
          <Radio value="company">Company</Radio>
        </RadioGroup>
      </Example>

      <Example page="radio-group" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="radio-group" title="Options with help text">
        <RadioGroup legend="Who can see your profile?" defaultValue="friends">
          <Radio value="all" description="Also people without an account">
            Everyone
          </Radio>
          <Radio value="friends" description="Only people you confirmed">
            Friends
          </Radio>
        </RadioGroup>
      </Example>

      <Example page="radio-group" title="Required in a form">
        <FormDemo />
      </Example>

      <Example page="radio-group" title="Invalid">
        <RadioGroup legend="Payment" error="Choose how you want to pay.">
          <Radio value="card">Card</Radio>
          <Radio value="invoice">Invoice</Radio>
        </RadioGroup>
        <RadioGroup legend="Delivery" invalid defaultValue="pickup">
          <Radio value="pickup">Pickup</Radio>
          <Radio value="mail">Mail</Radio>
        </RadioGroup>
      </Example>

      <Example page="radio-group" title="Disabled">
        <RadioGroup disabled legend="Region" defaultValue="eu">
          <Radio value="eu">Europe</Radio>
          <Radio value="us">America</Radio>
        </RadioGroup>
        <RadioGroup legend="Color" defaultValue="black">
          <Radio value="black">Black</Radio>
          <Radio value="white" disabled>
            White (sold out)
          </Radio>
          <Radio value="red">Red</Radio>
        </RadioGroup>
      </Example>

      <Example page="radio-group" title="Sizes, side by side">
        <RadioGroup legend="Small" size="small" defaultValue="yes">
          <div className="flex gap-4">
            <Radio value="yes">Yes</Radio>
            <Radio value="no">No</Radio>
          </div>
        </RadioGroup>
        <RadioGroup legend="Large" size="large" defaultValue="yes">
          <div className="flex gap-4">
            <Radio value="yes">Yes</Radio>
            <Radio value="no">No</Radio>
          </div>
        </RadioGroup>
      </Example>

      <Example page="radio-group" title="Your own classes">
        <RadioGroup legend="Priority" defaultValue="high">
          <Radio value="low" className="w-60 rounded-content border border-content-border p-4">
            Low
          </Radio>
          <Radio
            value="high"
            className="w-60 rounded-content border border-content-border p-4 has-checked:border-amber-400 [&_input]:checked:border-amber-300 [&_input]:checked:bg-amber-200"
          >
            High
          </Radio>
        </RadioGroup>
      </Example>
    </main>
  );
}
