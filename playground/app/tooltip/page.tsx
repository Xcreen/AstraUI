import { Button, Input, Label, Menu, MenuItem, Tooltip } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { DialogDemo } from "./dialog-demo";

export const metadata: Metadata = { title: "Tooltip · AstraUI playground" };

export default function TooltipPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Tooltip</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="tooltip" title="Basic">
        <Button iconOnly aria-label="Like" aria-describedby="like-tip">
          <Icon name="heart" />
        </Button>
        <Tooltip id="like-tip">Adds the page to your favorites</Tooltip>
      </Example>

      <Example page="tooltip" title="Placement">
        <Button severity="secondary" aria-describedby="bottom-tip">
          Bottom
        </Button>
        <Tooltip id="bottom-tip" placement="bottom">
          Below the button
        </Tooltip>
        <Button severity="secondary" aria-describedby="right-tip">
          Right
        </Button>
        <Tooltip id="right-tip" placement="right">
          Right of the button
        </Tooltip>
      </Example>

      <Example page="tooltip" title="At the edge of the window">
        <div className="flex w-full justify-end">
          <Button severity="secondary" aria-describedby="edge-tip">
            Edge
          </Button>
        </div>
        <Tooltip id="edge-tip">A longer text that would not fit centered above a button this close to the edge</Tooltip>
      </Example>

      <Example page="tooltip" title="On an input">
        <div className="flex flex-col gap-1">
          <Label htmlFor="code">Code</Label>
          <Input id="code" aria-describedby="code-tip" />
        </div>
        <Tooltip id="code-tip" placement="right">
          Six digits from the app
        </Tooltip>
      </Example>

      <Example page="tooltip" title="On a button that opens a menu">
        <Button severity="secondary" popoverTarget="more" aria-haspopup="menu" aria-describedby="more-tip">
          More
        </Button>
        <Tooltip id="more-tip">Rename or delete the page</Tooltip>
        <Menu id="more" aria-label="More">
          <MenuItem>Rename</MenuItem>
          <MenuItem>Delete</MenuItem>
        </Menu>
      </Example>

      <Example page="tooltip" title="In a dialog">
        <DialogDemo />
      </Example>

      <Example page="tooltip" title="Your own classes">
        <Button severity="secondary" aria-describedby="amber-tip">
          Amber
        </Button>
        <Tooltip id="amber-tip" className="rounded-pill bg-amber-200 text-amber-950">
          Amber and round
        </Tooltip>
      </Example>
    </main>
  );
}
