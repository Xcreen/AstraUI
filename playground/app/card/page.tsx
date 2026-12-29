import { Button, Card } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Card · AstraUI playground" };

export default function CardPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Card</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="card" title="Title, content and actions">
        <Card
          title="Free plan"
          headingLevel={3}
          actions={
            <>
              <Button>Upgrade</Button>
              <Button variant="text" severity="secondary">
                Compare plans
              </Button>
            </>
          }
        >
          Up to three projects and one team member.
        </Card>
      </Example>

      <Example page="card" title="Content only">
        <Card>Up to three projects and one team member.</Card>
      </Example>

      <Example page="card" title="Same height in a grid">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Card title="Free" headingLevel={3} actions={<Button variant="outlined">Choose Free</Button>}>
            Up to three projects.
          </Card>
          <Card title="Team" headingLevel={3} actions={<Button>Choose Team</Button>}>
            Any number of projects, shared folders for the whole team and a history of all changes of the last twelve
            months.
          </Card>
        </div>
      </Example>

      <Example page="card" title="Your own classes">
        <Card title="Raised" headingLevel={3} className="max-w-xs border-0 bg-amber-50 text-amber-950 shadow-raised">
          With another background and a shadow.
        </Card>
      </Example>
    </main>
  );
}
