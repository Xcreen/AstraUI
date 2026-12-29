import { Button, ButtonGroup } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "ButtonGroup · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

const alignments = [
  <Button key="left" iconOnly aria-label="Align left">
    <Icon name="alignLeft" />
  </Button>,
  <Button key="center" iconOnly aria-label="Align center">
    <Icon name="alignCenter" />
  </Button>,
  <Button key="right" iconOnly aria-label="Align right">
    <Icon name="alignRight" />
  </Button>,
];

const answers = [
  <Button key="yes">Yes</Button>,
  <Button key="no">No</Button>,
  <Button key="maybe">Maybe</Button>,
];

export default function ButtonGroupPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">ButtonGroup</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="button-group" title="Variants">
        <ButtonGroup aria-label="Filled">{answers}</ButtonGroup>
        <ButtonGroup aria-label="Outlined" variant="outlined">
          {answers}
        </ButtonGroup>
        <ButtonGroup aria-label="Text" variant="text">
          {answers}
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Severity">
        {severities.map((severity) => (
          <ButtonGroup key={severity ?? "primary"} severity={severity} aria-label={severity ?? "primary"}>
            <Button>{severity ?? "primary"}</Button>
            <Button iconOnly aria-label="More options">
              <Icon name="down" />
            </Button>
          </ButtonGroup>
        ))}
      </Example>

      <Example page="button-group" title="Severity, outlined">
        {severities.map((severity) => (
          <ButtonGroup
            key={severity ?? "primary"}
            severity={severity}
            variant="outlined"
            aria-label={severity ?? "primary"}
          >
            <Button>{severity ?? "primary"}</Button>
            <Button iconOnly aria-label="More options">
              <Icon name="down" />
            </Button>
          </ButtonGroup>
        ))}
      </Example>

      <Example page="button-group" title="Raised and rounded">
        <ButtonGroup raised aria-label="Raised">
          {answers}
        </ButtonGroup>
        <ButtonGroup rounded aria-label="Rounded">
          {answers}
        </ButtonGroup>
        <ButtonGroup rounded variant="outlined" aria-label="Rounded, outlined">
          {answers}
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Sizes">
        <ButtonGroup size="small" aria-label="Small">
          {answers}
        </ButtonGroup>
        <ButtonGroup aria-label="Normal">{answers}</ButtonGroup>
        <ButtonGroup size="large" aria-label="Large">
          {answers}
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Icons">
        <ButtonGroup aria-label="With icons">
          <Button>
            <Icon name="check" />
            Save
          </Button>
          <Button>
            <Icon name="close" />
            Cancel
          </Button>
        </ButtonGroup>
        <ButtonGroup severity="secondary" aria-label="Pages">
          <Button iconOnly aria-label="Previous">
            <Icon name="left" />
          </Button>
          <Button iconOnly aria-label="Next">
            <Icon name="right" />
          </Button>
        </ButtonGroup>
        <ButtonGroup variant="outlined" aria-label="Text alignment">
          {alignments}
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Vertical">
        <ButtonGroup orientation="vertical" aria-label="Vertical">
          {answers}
        </ButtonGroup>
        <ButtonGroup orientation="vertical" variant="outlined" aria-label="Vertical, outlined">
          {answers}
        </ButtonGroup>
        <ButtonGroup orientation="vertical" severity="secondary" aria-label="Text alignment, vertical">
          {alignments}
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Fluid">
        <ButtonGroup fluid aria-label="Fluid">
          {answers}
        </ButtonGroup>
        <ButtonGroup fluid variant="outlined" aria-label="Fluid, one button keeps its width">
          <Button>Export</Button>
          <Button iconOnly className="flex-none" aria-label="More export options">
            <Icon name="down" />
          </Button>
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Disabled">
        <ButtonGroup disabled aria-label="Disabled">
          {answers}
        </ButtonGroup>
        <ButtonGroup disabled aria-label="Disabled except for one">
          <Button>Disabled</Button>
          <Button>Disabled</Button>
          <Button disabled={false}>Enabled</Button>
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Own props and links">
        <ButtonGroup severity="secondary" aria-label="Mixed severities">
          <Button>Cancel</Button>
          <Button severity="danger">Delete</Button>
        </ButtonGroup>
        <ButtonGroup variant="outlined" aria-label="Links">
          <Button as={Link} href="/">
            Playground
          </Button>
          <Button as={Link} href="/button">
            Button
          </Button>
        </ButtonGroup>
      </Example>

      <Example page="button-group" title="Your own classes">
        <ButtonGroup className="*:border-transparent" aria-label="Without lines">
          {answers}
        </ButtonGroup>
      </Example>
    </main>
  );
}
