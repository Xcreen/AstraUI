import { Badge, Button } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Badge · AstraUI playground" };

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

export default function BadgePage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Badge</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="badge" title="Count">
        <Badge value={3} severity="danger" aria-hidden>
          <Button iconOnly severity="secondary" aria-label="Likes, 3 new">
            <Icon name="heart" />
          </Button>
        </Badge>
        <Badge value="99+" severity="danger" aria-hidden>
          <Button severity="secondary" aria-label="Messages, more than 99 unread">
            Messages
          </Button>
        </Badge>
      </Example>

      <Example page="badge" title="Dot">
        <Badge severity="success" aria-label="Online">
          <span className="flex size-10 items-center justify-center rounded-pill bg-secondary">AL</span>
        </Badge>
        <Badge severity="danger" aria-hidden>
          <Button iconOnly severity="secondary" aria-label="Likes, some are new">
            <Icon name="heart" />
          </Button>
        </Badge>
      </Example>

      <Example page="badge" title="In the text">
        <span className="flex items-center gap-2">
          Inbox <Badge value={12} aria-label="12 unread" />
        </span>
        <span className="flex items-center gap-2">
          <Badge severity="success" /> Online
        </span>
      </Example>

      <Example page="badge" title="Severity">
        {severities.map((severity) => (
          <Badge key={severity ?? "primary"} severity={severity} value={severity ?? "primary"} />
        ))}
        {severities.map((severity) => (
          <Badge key={severity ?? "primary"} severity={severity} />
        ))}
      </Example>

      <Example page="badge" title="Sizes">
        <Badge size="small" value={3} />
        <Badge value={3} />
        <Badge size="large" value={3} />
        <Badge size="small" />
        <Badge />
        <Badge size="large" />
      </Example>

      <Example page="badge" title="Your own classes">
        <Badge className="bg-amber-200 text-amber-950" value={3} />
        <Badge className="top-full bg-amber-500" aria-label="Away">
          <span className="flex size-10 items-center justify-center rounded-pill bg-secondary">AL</span>
        </Badge>
      </Example>
    </main>
  );
}
