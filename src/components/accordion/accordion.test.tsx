import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Disclosure } from "../disclosure/index.ts";
import { Accordion } from "./index.ts";

const open = () =>
  screen.getAllByRole<HTMLDetailsElement>("group").flatMap((section) => (section.open ? [section.id] : []));

// The browser reports the change in a task of its own.
const settle = () => act(() => new Promise((resolve) => setTimeout(resolve)));

async function click(title: string) {
  fireEvent.click(screen.getByText(title));
  await settle();
}

test("opening a section closes the other one, and both report it", async () => {
  const onFirst = vi.fn();
  const onSecond = vi.fn();
  render(
    <Accordion>
      <Disclosure id="a" title="First" defaultOpen onOpenChange={onFirst} />
      <div>
        <Disclosure id="b" title="Second" onOpenChange={onSecond} />
      </div>
    </Accordion>,
  );
  await settle();

  expect(open()).toEqual(["a"]);
  await click("Second");
  expect(open()).toEqual(["b"]);
  expect(onFirst.mock.calls).toEqual([[false]]);
  expect(onSecond.mock.calls).toEqual([[true]]);
  await click("Second");
  expect(open()).toEqual([]);
});

test("keeps several sections open with multiple", async () => {
  render(
    <Accordion multiple>
      <Disclosure id="a" title="First" />
      <Disclosure id="b" title="Second" />
    </Accordion>,
  );

  await click("First");
  await click("Second");
  expect(open()).toEqual(["a", "b"]);
});

test("does not affect other accordions or sections nested in its content", async () => {
  render(
    <>
      <Accordion>
        <Disclosure id="a" title="First">
          <Disclosure id="nested" title="Nested" />
        </Disclosure>
      </Accordion>
      <Accordion>
        <Disclosure id="other" title="Other" />
      </Accordion>
    </>,
  );

  await click("First");
  await click("Nested");
  await click("Other");
  expect(open()).toEqual(["a", "nested", "other"]);
});

test("passes its animation to its sections, but not to those nested in their content", () => {
  const section = (id: string) => document.getElementById(id)!.className;
  render(
    <>
      <Disclosure id="default" title="Default" />
      <Disclosure id="fade" title="Fade" animation="fade" />
      <Disclosure id="none" title="None" animation="none" />
      <Accordion animation="fade">
        <Disclosure id="a" title="First">
          <Disclosure id="nested" title="Nested" />
        </Disclosure>
        <Disclosure id="b" title="Second" animation="none" />
      </Accordion>
    </>,
  );

  expect(new Set([section("default"), section("fade"), section("none")]).size).toBe(3);
  expect(section("a")).toBe(section("fade"));
  expect(section("b")).toBe(section("none"));
  expect(section("nested")).toBe(section("default"));
});

test("passes on native props and the ref, and adds className to its own classes", async () => {
  const ref = { current: null as HTMLDivElement | null };
  const { rerender } = render(<Accordion ref={ref} data-testid="faq" className="mt-4" />);

  const accordion = screen.getByTestId("faq");
  expect(ref.current).toBe(accordion);
  expect(accordion.classList.contains("mt-4")).toBe(true);
  expect(accordion.classList.length).toBeGreaterThan(1);

  rerender(<Accordion data-testid="faq" />);
  await expectOwnClasses([accordion]);
});
