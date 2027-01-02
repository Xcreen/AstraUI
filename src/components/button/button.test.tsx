import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import type { Severity, Size } from "../../types/index.ts";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Button, type ButtonVariant } from "./index.ts";

const variants: (ButtonVariant | undefined)[] = [undefined, "outlined", "text", "link"];
const severities: (Severity | undefined)[] = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"];
const sizes: (Size | undefined)[] = [undefined, "small", "large"];

test("is a button that does not submit forms by default", () => {
  const onSubmit = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button>Cancel</Button>
      <Button type="submit">Save</Button>
    </form>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(onSubmit).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(onSubmit).toHaveBeenCalledOnce();
});

test("a forwarded undefined type keeps the safe default without changing reset or link types", () => {
  const submit = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  const reset = vi.fn();
  render(
    <form onSubmit={submit} onReset={reset}>
      <Button type={undefined}>Cancel</Button>
      <Button type="reset">Reset</Button>
      <Button as="a" href="/docs" type="text/html">
        Docs
      </Button>
    </form>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(submit).not.toHaveBeenCalled();
  expect(reset).toHaveBeenCalledOnce();
  expect(screen.getByRole("link").getAttribute("type")).toBe("text/html");
});

test.each([true, "true"] as const)("aria-disabled=%j keeps focus and blocks activation", (state) => {
  const onClick = vi.fn();
  const onSubmit = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button type="submit" aria-disabled={state} onClick={onClick} onClickCapture={onClick}>
        Save
      </Button>
    </form>,
  );
  const button = screen.getByRole("button");
  button.focus();
  fireEvent.click(button);
  expect(document.activeElement).toBe(button);
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(button.hasAttribute("aria-busy")).toBe(false);
});

test("passes on native props and the ref", () => {
  const onClick = vi.fn();
  const ref = { current: null as HTMLButtonElement | null };
  render(
    <Button ref={ref} onClick={onClick} iconOnly aria-label="Search">
      <svg />
    </Button>,
  );

  const button = screen.getByRole("button", { name: "Search" });
  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledOnce();
  expect(ref.current).toBe(button);
});

test("does not react when disabled", () => {
  const onClick = vi.fn();
  render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  );

  fireEvent.click(screen.getByRole("button"));
  expect(onClick).not.toHaveBeenCalled();
});

test("ignores clicks while loading, but keeps focus and name", () => {
  const onClick = vi.fn();
  const onClickCapture = vi.fn();
  const onSubmit = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  const saveButton = (loading: boolean) => (
    <form onSubmit={onSubmit}>
      <Button type="submit" loading={loading} onClick={onClick} onClickCapture={onClickCapture}>
        Save
      </Button>
    </form>
  );
  const { rerender } = render(saveButton(false));
  const button = screen.getByRole("button", { name: "Save" });
  button.focus();

  rerender(saveButton(true));
  fireEvent.click(screen.getByRole("button", { name: "Save", busy: true }));
  expect(onClickCapture).not.toHaveBeenCalled();
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(button);
  expect(button.getAttribute("aria-disabled")).toBe("true");

  rerender(saveButton(false));
  expect(button.getAttribute("type")).toBe("submit");
  expect(button.hasAttribute("aria-disabled")).toBe(false);
  fireEvent.click(button);
  expect(onClickCapture).toHaveBeenCalledOnce();
  expect(onClick).toHaveBeenCalledOnce();
  expect(onSubmit).toHaveBeenCalledOnce();
});

test("links have neither loading nor disabled", () => {
  // @ts-expect-error a link cannot be disabled
  void (<Button as="a" href="/docs" disabled />);
  // @ts-expect-error a link cannot be loading
  void (<Button as="a" href="/docs" loading />);
});

test("renders as a link", () => {
  render(
    <Button as="a" href="/docs">
      Docs
    </Button>,
  );

  const link = screen.getByRole("link", { name: "Docs" });
  expect(link.getAttribute("href")).toBe("/docs");
  expect(link.hasAttribute("type")).toBe(false);
});

test("adds className to its own classes", () => {
  render(<Button className="bg-amber-200">Save</Button>);

  const { classList } = screen.getByRole("button");
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-primary-action")).toBe(true);
});

test("only filled primary buttons use the selection colors for a pressed or current state", () => {
  render(
    <>
      <Button aria-pressed="true">Pressed</Button>
      <Button aria-pressed="false">Idle</Button>
      <Button aria-current="page" severity="success">Success</Button>
      <Button aria-current="page" variant="text">Text</Button>
    </>,
  );
  expect(screen.getByText("Pressed").classList.contains("astra:bg-highlight")).toBe(true);
  expect(screen.getByText("Idle").classList.contains("astra:bg-primary-action")).toBe(true);
  expect(screen.getByText("Success").classList.contains("astra:bg-success")).toBe(true);
  expect(screen.getByText("Text").classList.contains("astra:text-primary-text")).toBe(true);
});

test("every class of its own exists and is in the layer that className wins against", async () => {
  for (const variant of variants)
    for (const severity of severities)
      for (const size of sizes)
        for (const on of [true, false])
          render(<Button variant={variant} severity={severity} size={size} raised={on} rounded={on} iconOnly={on} fluid={on} loading={on} />);

  await expectOwnClasses(screen.getAllByRole("button").flatMap((button) => [button, ...button.querySelectorAll("svg")]));
});
