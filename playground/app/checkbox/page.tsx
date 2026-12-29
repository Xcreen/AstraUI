import { Checkbox } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";
import { FormDemo } from "./form-demo";
import { SelectAllDemo } from "./select-all-demo";

export const metadata: Metadata = { title: "Checkbox · AstraUI playground" };

export default function CheckboxPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Checkbox</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="checkbox" title="Basic">
        <Checkbox>Accept terms and conditions</Checkbox>
        <Checkbox defaultChecked>Checked at the start</Checkbox>
      </Example>

      <Example page="checkbox" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="checkbox" title="Indeterminate">
        <SelectAllDemo />
      </Example>

      <Example page="checkbox" title="Description">
        <Checkbox description="We send at most one email per week.">Newsletter</Checkbox>
      </Example>

      <Example page="checkbox" title="Invalid">
        <Checkbox invalid description="Accept the terms to continue.">
          Accept terms and conditions
        </Checkbox>
        <Checkbox invalid defaultChecked>
          Checked
        </Checkbox>
      </Example>

      <Example page="checkbox" title="Disabled">
        <Checkbox disabled description="Coming soon">
          Premium feature
        </Checkbox>
        <Checkbox disabled defaultChecked>
          Checked
        </Checkbox>
      </Example>

      <Example page="checkbox" title="Sizes">
        <Checkbox size="small" defaultChecked>
          Small
        </Checkbox>
        <Checkbox defaultChecked>Normal</Checkbox>
        <Checkbox size="large" defaultChecked>
          Large
        </Checkbox>
      </Example>

      <Example page="checkbox" title="Rounded">
        <Checkbox rounded size="small" defaultChecked>
          Small
        </Checkbox>
        <Checkbox rounded defaultChecked>
          Normal
        </Checkbox>
        <Checkbox rounded size="large" defaultChecked>
          Large
        </Checkbox>
      </Example>

      <Example page="checkbox" title="Your own icon">
        <Checkbox icon={<Icon name="heart" />} defaultChecked>
          Like
        </Checkbox>
        <Checkbox icon={<Icon name="close" />} defaultChecked>
          Exclude
        </Checkbox>
      </Example>

      <Example page="checkbox" title="Label elsewhere">
        <label htmlFor="notifications">Notifications</label>
        <Checkbox id="notifications" />
      </Example>

      <Example page="checkbox" title="In a form">
        <FormDemo />
      </Example>

      <Example page="checkbox" title="Your own classes">
        <Checkbox className="[&_input]:checked:border-amber-300 [&_input]:checked:bg-amber-200" defaultChecked>
          Amber when checked
        </Checkbox>
        <Checkbox className="w-full rounded-content border border-content-border p-4" description="Full width">
          Card
        </Checkbox>
      </Example>
    </main>
  );
}
