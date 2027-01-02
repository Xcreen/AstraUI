import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import type { Severity } from "../../types/index.ts";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { ProgressBar } from "./index.ts";

const severities: (Severity | undefined)[] = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"];
const bar = () => screen.getByRole<HTMLProgressElement>("progressbar");

test("counts to 100 or to max, and has no position without a value", () => {
  const { rerender } = render(<ProgressBar value={25} />);
  expect(bar().position).toBe(0.25);

  rerender(<ProgressBar value={3} max={4} />);
  expect(bar().position).toBe(0.75);

  rerender(<ProgressBar value={0} />);
  expect(bar().position).toBe(0);

  rerender(<ProgressBar />);
  expect(bar().position).toBe(-1);
});

test("is named by a label and passes on native props and the ref", () => {
  const ref = { current: null as HTMLProgressElement | null };
  render(
    <>
      <label htmlFor="upload">Upload</label>
      <ProgressBar ref={ref} id="upload" value={40} />
    </>,
  );
  expect(ref.current).toBe(screen.getByRole("progressbar", { name: "Upload" }));
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<ProgressBar className="text-amber-500" />);
  expect(bar().classList.contains("text-amber-500")).toBe(true);
  expect(bar().classList.contains("astra:text-(--astra-primary-bar)")).toBe(true);

  rerender(
    <>
      {severities.map((severity) => (
        <ProgressBar key={severity ?? "primary"} severity={severity} />
      ))}
      <ProgressBar size="small" />
      <ProgressBar size="large" />
    </>,
  );
  await expectOwnClasses([...container.children]);
});
