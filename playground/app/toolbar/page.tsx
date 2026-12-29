import { Button, ButtonGroup, Checkbox, Input, Popover, ToggleButton, ToggleButtonGroup, Toolbar } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Toolbar · AstraUI playground" };

export default function ToolbarPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">Toolbar</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="toolbar" title="Different tools">
        <Toolbar aria-label="Text">
          <ToggleButtonGroup multiple aria-label="Format">
            <ToggleButton value="bold">Bold</ToggleButton>
            <ToggleButton value="italic">Italic</ToggleButton>
          </ToggleButtonGroup>
          <ToggleButtonGroup defaultValue="left" allowEmpty={false} aria-label="Alignment">
            <ToggleButton value="left" iconOnly aria-label="Align left">
              <Icon name="alignLeft" />
            </ToggleButton>
            <ToggleButton value="center" iconOnly aria-label="Align center">
              <Icon name="alignCenter" />
            </ToggleButton>
          </ToggleButtonGroup>
          <Button variant="text" disabled>
            Undo
          </Button>
          <Button as={Link} href="/" variant="link">
            Help
          </Button>
        </Toolbar>
      </Example>

      <Example page="toolbar" title="With a text field">
        <Toolbar aria-label="Files">
          <ButtonGroup severity="secondary" aria-label="File">
            <Button>New</Button>
            <Button>Copy</Button>
          </ButtonGroup>
          <Input type="search" placeholder="Search" aria-label="Search files" />
          <Button>Upload</Button>
        </Toolbar>
      </Example>

      <Example page="toolbar" title="With a popover">
        <Toolbar aria-label="Tickets">
          <Button>New ticket</Button>
          <Button variant="outlined" popoverTarget="ticket-filter">
            Filter
          </Button>
          <Popover id="ticket-filter" aria-label="Filter" className="p-4">
            <Checkbox>Only open tickets</Checkbox>
          </Popover>
          <Button variant="text">Export</Button>
        </Toolbar>
      </Example>
    </main>
  );
}
