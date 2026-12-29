import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactNode } from "react";
import { exampleCode } from "./example-code";

/** `page` is the folder in `app/` that the example is in. Its code is read from there. */
export async function Example({ page, title, children }: { page: string; title: string; children: ReactNode }) {
  const folder = path.join(process.cwd(), "app", page);
  const files = (await readdir(folder)).filter((file) => file.endsWith(".tsx"));
  const sources = await Promise.all(files.map((file) => readFile(path.join(folder, file), "utf8")));
  const code = exampleCode(sources.join("\n").replaceAll("\r\n", "\n"), title);

  return (
    <section>
      <h2 className="mb-3 text-heading-5">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
      <pre className="mt-3 rounded-content border border-content-border p-4 text-body-sm wrap-break-word whitespace-pre-wrap">
        <code>{code}</code>
      </pre>
    </section>
  );
}
