import { Skeleton } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { LoadingDemo } from "./loading-demo";

export const metadata: Metadata = { title: "Skeleton · AstraUI playground" };

export default function SkeletonPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Skeleton</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="skeleton" title="Text">
        <Skeleton className="h-[3lh] w-full max-w-prose" />
      </Example>

      <Example page="skeleton" title="Picture">
        <Skeleton className="size-16" />
        <Skeleton rounded className="size-16" />
      </Example>

      <Example page="skeleton" title="Table rows">
        <table aria-busy aria-label="Orders" className="w-full max-w-md text-start">
          <tbody>
            {[1, 2, 3].map((row) => (
              <tr key={row} className="border-b border-content-border">
                <td className="w-2/3 p-2">
                  <Skeleton />
                </td>
                <td className="p-2">
                  <Skeleton />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Example>

      <Example page="skeleton" title="Until the content is there">
        <LoadingDemo />
      </Example>

      <Example page="skeleton" title="Your own classes">
        <Skeleton className="w-40 rounded-none bg-amber-200" />
      </Example>
    </main>
  );
}
