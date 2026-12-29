import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Input } from "../input/index.ts";
import { Label } from "./index.ts";

test("names the input and passes native props and the ref to the label", () => {
  const ref = { current: null as HTMLLabelElement | null };
  render(
    <>
      <Label ref={ref} htmlFor="email" title="Work address">
        Email
      </Label>
      <Input id="email" />
    </>,
  );

  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Email" }).labels![0]).toBe(ref.current);
  expect(ref.current!.title).toBe("Work address");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<Label className="text-amber-950">Name</Label>);
  const { classList } = screen.getByText("Name");
  expect(classList.contains("text-amber-950")).toBe(true);
  expect(classList.contains("astra:text-control")).toBe(true);

  rerender(<Label>Name</Label>);
  await expectOwnClasses([screen.getByText("Name")]);
});
