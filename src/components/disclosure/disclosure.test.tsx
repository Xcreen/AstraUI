import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Disclosure } from "./index.ts";

const details = () => screen.getByRole<HTMLDetailsElement>("group");

// The browser reports the change in a task of its own.
const settle = () => act(() => new Promise((resolve) => setTimeout(resolve)));

async function click(title: string) {
  fireEvent.click(screen.getByText(title));
  await settle();
}

test("opens, closes and reports it", async () => {
  const onOpenChange = vi.fn();
  render(
    <Disclosure title="Shipping" onOpenChange={onOpenChange}>
      Two days
    </Disclosure>,
  );

  expect(details().open).toBe(false);
  await click("Shipping");
  expect(details().open).toBe(true);
  await click("Shipping");
  expect(details().open).toBe(false);
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
});

test("can start open, which is not reported as a change", async () => {
  const onOpenChange = vi.fn();
  render(<Disclosure title="Shipping" defaultOpen onOpenChange={onOpenChange} />);

  await settle();
  expect(details().open).toBe(true);
  expect(onOpenChange).not.toHaveBeenCalled();
});

test("leaves the state to the parent when controlled", async () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(<Disclosure title="Shipping" open={false} onOpenChange={onOpenChange} />);

  await click("Shipping");
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(details().open).toBe(false);

  rerender(<Disclosure title="Shipping" open onOpenChange={onOpenChange} />);
  await settle();
  expect(details().open).toBe(true);
  expect(onOpenChange).toHaveBeenCalledOnce();
});

test("reports when the browser opens it without a click", async () => {
  const onOpenChange = vi.fn();
  const onToggle = vi.fn();
  render(<Disclosure title="Shipping" onOpenChange={onOpenChange} onToggle={onToggle} />);

  details().open = true;
  await settle();
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(onToggle).toHaveBeenCalledOnce();
});

test("passes on native props and the ref", () => {
  const ref = { current: null as HTMLDetailsElement | null };
  render(<Disclosure ref={ref} id="shipping" title="Shipping" />);

  expect(details().id).toBe("shipping");
  expect(ref.current).toBe(details());
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<Disclosure title="Shipping" className="border-0" />);
  expect(details().classList.contains("border-0")).toBe(true);
  expect(details().classList.contains("astra:border")).toBe(true);

  rerender(<Disclosure title="Shipping" />);
  await expectOwnClasses([details(), ...details().querySelectorAll("*")]);

  for (const animation of ["fade", "slide", "spring", "none"] as const) {
    rerender(<Disclosure title="Shipping" animation={animation} />);
    await expectOwnClasses([details()]);
  }
});
