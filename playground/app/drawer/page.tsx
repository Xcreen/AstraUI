import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { AnimationDemo } from "./animation-demo";
import { ClassesDemo } from "./classes-demo";
import { FilterDemo } from "./filter-demo";
import { NavigationDemo } from "./navigation-demo";

export const metadata: Metadata = { title: "Drawer · AstraUI playground" };

export default function DrawerPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Drawer</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="drawer" title="Left">
        <NavigationDemo />
      </Example>

      <Example page="drawer" title="Right">
        <FilterDemo />
      </Example>

      <Example page="drawer" title="Animations">
        <AnimationDemo />
      </Example>

      <Example page="drawer" title="Your own classes">
        <ClassesDemo />
      </Example>
    </main>
  );
}
