import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Checkbox } from "./index.ts";

const checkbox = () => screen.getByRole<HTMLInputElement>("checkbox");
const path = () => document.querySelector("path")!.getAttribute("d");

test("keeps its own state and reports it, also for clicks on the label", () => {
  const onCheckedChange = vi.fn();
  const onChange = vi.fn();
  render(
    <Checkbox onCheckedChange={onCheckedChange} onChange={onChange}>
      Accept
    </Checkbox>,
  );

  expect(checkbox().checked).toBe(false);
  fireEvent.click(screen.getByText("Accept"));
  expect(checkbox().checked).toBe(true);
  fireEvent.click(checkbox());
  expect(checkbox().checked).toBe(false);
  expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
  expect(onChange).toHaveBeenCalledTimes(2);
});

test("leaves the state to the parent when controlled", () => {
  const onCheckedChange = vi.fn();
  const { rerender } = render(<Checkbox checked={false} onCheckedChange={onCheckedChange} />);

  fireEvent.click(checkbox());
  expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(checkbox().checked).toBe(false);

  rerender(<Checkbox checked onCheckedChange={onCheckedChange} />);
  expect(checkbox().checked).toBe(true);
});

test("is indeterminate until the prop changes, not until the next click", () => {
  const { rerender } = render(<Checkbox indeterminate />);
  const dash = path();

  expect(checkbox().indeterminate).toBe(true);
  fireEvent.click(checkbox());
  expect(checkbox().indeterminate).toBe(true);

  rerender(<Checkbox />);
  expect(checkbox().indeterminate).toBe(false);
  expect(path()).not.toBe(dash);
});

test("does not change when disabled", () => {
  const onCheckedChange = vi.fn();
  render(
    <Checkbox disabled onCheckedChange={onCheckedChange}>
      Accept
    </Checkbox>,
  );

  fireEvent.click(screen.getByText("Accept"));
  expect(checkbox().checked).toBe(false);
  expect(onCheckedChange).not.toHaveBeenCalled();
});

test("is named by its label only and described by description and error, which marks it as wrong", () => {
  render(
    <>
      <Checkbox description="You can read them first" error="Required to continue">
        Accept
      </Checkbox>
      <Checkbox invalid={false} error="Not saved" aria-label="Valid" />
    </>,
  );

  const input = screen.getByRole("checkbox", {
    name: "Accept",
    description: "You can read them first Required to continue",
  });
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByRole("checkbox", { name: "Valid", description: "Not saved" }).getAttribute("aria-invalid")).toBe("false");
});

test("keeps its description next to an aria-describedby from outside", () => {
  render(
    <>
      <Checkbox description="Once a month" aria-describedby="tip" />
      <span id="tip">You can stop at any time</span>
    </>,
  );
  expect(screen.getByRole("checkbox", { description: "Once a month You can stop at any time" })).toBe(checkbox());
});

test("can be named by a label elsewhere", () => {
  render(
    <>
      <Checkbox id="news" />
      <label htmlFor="news">Newsletter</label>
    </>,
  );

  fireEvent.click(screen.getByText("Newsletter"));
  expect(screen.getByRole<HTMLInputElement>("checkbox", { name: "Newsletter" }).checked).toBe(true);
});

test("is part of forms", () => {
  render(
    <form data-testid="form">
      <Checkbox name="topics" value="news" defaultChecked />
      <Checkbox name="topics" value="offers" />
    </form>,
  );

  expect(new FormData(screen.getByTestId<HTMLFormElement>("form")).getAll("topics")).toEqual(["news"]);
});

test("passes native props and the ref to the input, and shows its own icon", () => {
  const ref = { current: null as HTMLInputElement | null };
  render(<Checkbox ref={ref} required aria-label="Like" icon={<svg data-testid="heart" />} />);

  const input = screen.getByRole<HTMLInputElement>("checkbox", { name: "Like" });
  expect(input.required).toBe(true);
  expect(ref.current).toBe(input);
  expect(screen.getByTestId("heart")).toBeTruthy();
  expect(document.querySelector("path")).toBeNull();
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Checkbox className="text-amber-950" />);
  const { classList } = container.firstElementChild!;
  expect(classList.contains("text-amber-950")).toBe(true);
  expect(classList.contains("astra:text-control")).toBe(true);

  rerender(
    <>
      <Checkbox description="Help">Label</Checkbox>
      <Checkbox error="Error" rounded size="small" />
      <Checkbox size="large" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
