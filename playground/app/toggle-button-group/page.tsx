import { ToggleButton, ToggleButtonGroup } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";

export const metadata: Metadata = { title: "ToggleButtonGroup · AstraUI playground" };

const alignments = [
  <ToggleButton key="left" value="left" iconOnly aria-label="Align left">
    <Icon name="alignLeft" />
  </ToggleButton>,
  <ToggleButton key="center" value="center" iconOnly aria-label="Align center">
    <Icon name="alignCenter" />
  </ToggleButton>,
  <ToggleButton key="right" value="right" iconOnly aria-label="Align right">
    <Icon name="alignRight" />
  </ToggleButton>,
];

const formats = [
  <ToggleButton key="bold" value="bold">
    Bold
  </ToggleButton>,
  <ToggleButton key="italic" value="italic">
    Italic
  </ToggleButton>,
  <ToggleButton key="underline" value="underline">
    Underline
  </ToggleButton>,
];

export default function ToggleButtonGroupPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">ToggleButtonGroup</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="toggle-button-group" title="One value">
        <ToggleButtonGroup defaultValue="left" aria-label="Text alignment">
          {alignments}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Always one pressed">
        <ToggleButtonGroup defaultValue="left" allowEmpty={false} aria-label="Text alignment, never empty">
          {alignments}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Several values">
        <ToggleButtonGroup multiple defaultValue={["bold", "italic"]} aria-label="Format">
          {formats}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Controlled">
        <ControlledDemo />
      </Example>

      <Example page="toggle-button-group" title="Variants">
        <ToggleButtonGroup defaultValue="italic" aria-label="Filled">
          {formats}
        </ToggleButtonGroup>
        <ToggleButtonGroup defaultValue="italic" variant="outlined" aria-label="Outlined">
          {formats}
        </ToggleButtonGroup>
        <ToggleButtonGroup defaultValue="italic" variant="text" aria-label="Text">
          {formats}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Raised and rounded">
        <ToggleButtonGroup defaultValue="bold" raised aria-label="Raised">
          {formats}
        </ToggleButtonGroup>
        <ToggleButtonGroup defaultValue="bold" rounded aria-label="Rounded">
          {formats}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Sizes">
        <ToggleButtonGroup defaultValue="bold" size="small" aria-label="Small">
          {formats}
        </ToggleButtonGroup>
        <ToggleButtonGroup defaultValue="bold" aria-label="Normal">
          {formats}
        </ToggleButtonGroup>
        <ToggleButtonGroup defaultValue="bold" size="large" aria-label="Large">
          {formats}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Vertical">
        <ToggleButtonGroup defaultValue="bold" orientation="vertical" aria-label="Vertical">
          {formats}
        </ToggleButtonGroup>
        <ToggleButtonGroup defaultValue="left" orientation="vertical" variant="outlined" aria-label="Vertical, outlined">
          {alignments}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Fluid">
        <ToggleButtonGroup defaultValue="bold" fluid aria-label="Fluid">
          {formats}
        </ToggleButtonGroup>
      </Example>

      <Example page="toggle-button-group" title="Disabled">
        <ToggleButtonGroup defaultValue="bold" disabled aria-label="Disabled">
          {formats}
        </ToggleButtonGroup>
        <ToggleButtonGroup aria-label="One button disabled">
          <ToggleButton value="day">Day</ToggleButton>
          <ToggleButton value="week" disabled>
            Week
          </ToggleButton>
          <ToggleButton value="month">Month</ToggleButton>
        </ToggleButtonGroup>
      </Example>
    </main>
  );
}
