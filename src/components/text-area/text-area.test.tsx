import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Input } from "../input/index.ts";
import { TextField } from "../text-field/index.ts";
import { TextArea } from "./index.ts";

test("passes native props and the ref to the textarea", () => {
  const ref = { current: null as HTMLTextAreaElement | null };
  const onChange = vi.fn();
  render(<TextArea ref={ref} name="bio" rows={4} required aria-label="Bio" onChange={onChange} />);

  const area = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Bio" });
  expect(ref.current).toBe(area);
  expect(area.name).toBe("bio");
  expect(area.rows).toBe(4);
  expect(area.required).toBe(true);

  fireEvent.change(area, { target: { value: "Two\nlines" } });
  expect(area.value).toBe("Two\nlines");
  expect(onChange).toHaveBeenCalledOnce();
});

test("tells screen readers that it is invalid", () => {
  render(<TextArea invalid />);
  expect(screen.getByRole("textbox").getAttribute("aria-invalid")).toBe("true");
});

test("looks like an input with the same props, and adds className", async () => {
  const look = { variant: "filled", size: "small", invalid: true, fluid: true, className: "bg-amber-200" } as const;
  const { container } = render(
    <>
      <Input {...look} />
      <TextArea {...look} />
      <TextArea />
    </>,
  );

  const [input, area, plain] = container.children;
  expect(area.className).toBe(input.className);
  expect(area.classList.contains("bg-amber-200")).toBe(true);
  await expectOwnClasses([plain]);
});

test("takes the place of the input in a TextField", () => {
  const ref = { current: null as HTMLTextAreaElement | null };
  render(<TextField as={TextArea} ref={ref} label="Bio" rows={4} description="Two sentences." error="Too long." />);

  const area = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: "Bio",
    description: "Two sentences. Too long.",
  });
  expect(ref.current).toBe(area);
  expect(area.rows).toBe(4);
  expect(area.getAttribute("aria-invalid")).toBe("true");
  // @ts-expect-error rows is only for a TextArea
  void (<TextField label="Name" rows={4} />);
});
