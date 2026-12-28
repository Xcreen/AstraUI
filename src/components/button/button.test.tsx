/// <reference types="vite/client" />
import { fireEvent, render, screen } from "@testing-library/react";
import { compile } from "tailwindcss";
import tailwindTheme from "tailwindcss/theme.css?raw";
import { expect, test, vi } from "vitest";
import astraTheme from "../../../theme.css?raw";
import type { Severity, Size } from "../../types/index.ts";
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
  expect(classList.contains("astra:bg-primary")).toBe(true);
});

test("every class of its own exists and is in the layer that className wins against", async () => {
  for (const variant of variants)
    for (const severity of severities)
      for (const size of sizes)
        for (const on of [true, false])
          render(<Button variant={variant} severity={severity} size={size} raised={on} rounded={on} iconOnly={on} />);
  const classes = new Set(screen.getAllByRole("button").flatMap((button) => [...button.classList]));

  const tailwind = await compile(`${tailwindTheme}\n${astraTheme}\n@tailwind utilities;`);
  let css = tailwind.build([]);
  for (const name of classes) {
    expect(name).toMatch(/^astra:/);
    const next = tailwind.build([name]);
    expect(next, `${name} generates no CSS`).not.toBe(css);
    css = next;
  }
});
