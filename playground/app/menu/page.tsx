import { Button, ButtonGroup, Menu, MenuItem } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { DialogDemo } from "./dialog-demo";

export const metadata: Metadata = { title: "Menu · AstraUI playground" };

export default function MenuPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Menu</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="menu" title="Basic">
        <Button popoverTarget="actions" aria-haspopup="menu">
          Actions <Icon name="down" />
        </Button>
        <Menu id="actions" aria-label="Actions">
          <MenuItem>
            <Icon name="check" />
            Mark as done
          </MenuItem>
          <MenuItem>
            <Icon name="heart" />
            Like
          </MenuItem>
          <MenuItem disabled>
            <Icon name="right" />
            Move
          </MenuItem>
          <hr />
          <MenuItem severity="danger">
            <Icon name="close" />
            Delete
          </MenuItem>
        </Menu>
      </Example>

      <Example page="menu" title="Links">
        <Button severity="secondary" popoverTarget="pages" aria-haspopup="menu">
          Go to
        </Button>
        <Menu id="pages" aria-label="Go to">
          <MenuItem as={Link} href="/popover">
            Popover
          </MenuItem>
          <MenuItem as={Link} href="/select">
            Select
          </MenuItem>
        </Menu>
      </Example>

      <Example page="menu" title="Next to a main action">
        <ButtonGroup aria-label="Save">
          <Button>Save</Button>
          <Button iconOnly popoverTarget="save-options" aria-haspopup="menu" aria-label="More save options">
            <Icon name="down" />
          </Button>
          <Menu id="save-options" aria-label="More save options">
            <MenuItem>Save as a copy</MenuItem>
            <MenuItem>Save as a template</MenuItem>
          </Menu>
        </ButtonGroup>
      </Example>

      <Example page="menu" title="With a dialog">
        <DialogDemo />
      </Example>

      <Example page="menu" title="Animations">
        {(["fade", "slide", "spring", "reveal", "none"] as const).map((animation) => (
          <Fragment key={animation}>
            <Button severity="secondary" popoverTarget={animation} aria-haspopup="menu">
              {animation}
            </Button>
            <Menu id={animation} aria-label={animation} animation={animation}>
              <MenuItem>Copy</MenuItem>
              <MenuItem>Move</MenuItem>
              <MenuItem>Rename</MenuItem>
            </Menu>
          </Fragment>
        ))}
      </Example>

      <Example page="menu" title="Your own classes">
        <Button severity="secondary" popoverTarget="amber" aria-haspopup="menu">
          Amber
        </Button>
        <Menu id="amber" aria-label="Amber" className="w-60 border-amber-300 bg-amber-100 text-amber-950">
          <MenuItem className="hover:bg-amber-200">First</MenuItem>
          <MenuItem className="hover:bg-amber-200">Second</MenuItem>
        </Menu>
      </Example>
    </main>
  );
}
