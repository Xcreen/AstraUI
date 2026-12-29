import { Divider } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Divider · AstraUI playground" };

export default function DividerPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Divider</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="divider" title="Horizontal">
        <div className="flex w-full flex-col gap-3">
          <p>Profile</p>
          <Divider />
          <p>Notifications</p>
        </div>
      </Example>

      <Example page="divider" title="With a label">
        <div className="w-full">
          <Divider>or</Divider>
        </div>
      </Example>

      <Example page="divider" title="Vertical">
        <div className="flex items-center gap-3">
          <span>Edit</span>
          <Divider orientation="vertical" />
          <span>Copy</span>
          <Divider orientation="vertical" />
          <span>Delete</span>
        </div>
      </Example>

      <Example page="divider" title="Vertical with a label">
        <div className="flex h-32 gap-3">
          <span>Sign in</span>
          <Divider orientation="vertical">or</Divider>
          <span>Create an account</span>
        </div>
      </Example>

      <Example page="divider" title="Your own classes">
        <div className="flex w-full flex-col gap-6">
          <Divider className="border-dashed border-amber-500" />
          <Divider className="before:hidden">Label at the start</Divider>
        </div>
      </Example>
    </main>
  );
}
