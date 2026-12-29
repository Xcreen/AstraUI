import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Input } from "../input/index.ts";
import { Description } from "./index.ts";

test("describes the input and passes native props and the ref on", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(
    <>
      <Input aria-label="Email" aria-describedby="email-help" />
      <Description ref={ref} id="email-help" title="Help">
        Only for receipts.
      </Description>
    </>,
  );

  expect(screen.getByRole("textbox", { description: "Only for receipts." })).toBeTruthy();
  expect(ref.current).toBe(screen.getByTitle("Help"));
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<Description className="text-amber-950">Help</Description>);
  const { classList } = screen.getByText("Help");
  expect(classList.contains("text-amber-950")).toBe(true);
  expect(classList.contains("astra:text-control")).toBe(true);

  rerender(<Description>Help</Description>);
  await expectOwnClasses([screen.getByText("Help")]);
});
