import { Button, Checkbox, Input, Label, Popover } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { DialogDemo } from "./dialog-demo";

export const metadata: Metadata = { title: "Popover · AstraUI playground" };

export default function PopoverPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Popover</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="popover" title="Basic">
        <Button popoverTarget="filter">Filter</Button>
        <Popover id="filter" aria-label="Filter">
          <div className="flex flex-col items-start gap-3">
            <Checkbox defaultChecked>Only open tickets</Checkbox>
            <Checkbox>Assigned to me</Checkbox>
            <Button size="small" popoverTarget="filter" popoverTargetAction="hide">
              Done
            </Button>
          </div>
        </Popover>
      </Example>

      <Example page="popover" title="Placement">
        <Button severity="secondary" popoverTarget="top">
          Top
        </Button>
        <Popover id="top" placement="top">
          Above the button
        </Popover>
        <Button severity="secondary" popoverTarget="right">
          Right
        </Button>
        <Popover id="right" placement="right">
          Right of the button
        </Popover>
        <Button severity="secondary" popoverTarget="left">
          Left
        </Button>
        <Popover id="left" placement="left">
          Left of the button
        </Popover>
      </Example>

      <Example page="popover" title="At the edge of the window">
        <div className="flex w-full justify-end">
          <Button severity="secondary" popoverTarget="edge">
            Opens to the left
          </Button>
        </div>
        <Popover id="edge" className="w-80">
          There is not enough space to the right of the button, so this popover lines up with its other edge.
        </Popover>
      </Example>

      <Example page="popover" title="Nested">
        <Button severity="secondary" popoverTarget="account">
          Account
        </Button>
        <Popover id="account" aria-label="Account">
          <div className="flex flex-col items-start gap-2">
            <Label htmlFor="nickname">Nickname</Label>
            <Input id="nickname" defaultValue="Ada" />
            <Button variant="link" size="small" popoverTarget="nickname-rules">
              Rules
            </Button>
            <Popover id="nickname-rules">At least three letters.</Popover>
          </div>
        </Popover>
      </Example>

      <Example page="popover" title="In a dialog">
        <DialogDemo />
      </Example>

      <Example page="popover" title="Animations">
        {(["fade", "slide", "spring", "reveal", "none"] as const).map((animation) => (
          <Fragment key={animation}>
            <Button severity="secondary" popoverTarget={animation}>
              {animation}
            </Button>
            <Popover id={animation} placement="right" animation={animation}>
              Opens and closes with this animation
            </Popover>
          </Fragment>
        ))}
      </Example>

      <Example page="popover" title="Your own classes">
        <Button severity="secondary" popoverTarget="amber">
          Amber
        </Button>
        <Popover id="amber" className="rounded-none border-amber-300 bg-amber-200 p-6 text-amber-950">
          Amber, square and with more padding
        </Popover>
      </Example>
    </main>
  );
}
