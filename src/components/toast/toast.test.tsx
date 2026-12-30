import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { toast, Toaster } from "./index.ts";
import { getQueue, removeToast } from "./toast.ts";

// jsdom hides popovers but cannot show them. Popovers and dialogs are covered by the Playwright tests.
HTMLElement.prototype.showPopover = function () {
  this.removeAttribute("popover");
};

const area = () => screen.getByRole("region", { name: "Notifications" });
const wait = (milliseconds: number) => act(() => vi.advanceTimersByTime(milliseconds));

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  act(() => getQueue().forEach(({ id }) => removeToast(id)));
  vi.useRealTimers();
});

test("shows a message in a live area that already existed, and hides it after its time", () => {
  render(<Toaster />);
  const before = area();
  expect(before.getAttribute("aria-live")).toBe("polite");
  expect(before.textContent).toBe("");

  act(() => void toast({ title: "Saved", description: "All good", duration: 1000 }));
  expect(area()).toBe(before);
  expect(before.textContent).toBe("SavedAll good");
  wait(999);
  expect(before.textContent).toBe("SavedAll good");
  wait(1);
  expect(before.textContent).toBe("");
});

test("shows three at once, and the time of the others starts when they appear", () => {
  render(<Toaster />);
  act(() => ["1", "2", "3", "4"].forEach((title) => toast({ title, duration: 1000 })));
  expect(area().textContent).toBe("123");
  wait(1000);
  expect(area().textContent).toBe("4");
  wait(999);
  expect(area().textContent).toBe("4");
  wait(1);
  expect(area().textContent).toBe("");
});

test("pauses while hovered or focused and continues with the rest of the time", () => {
  render(<Toaster />);
  act(() => void toast({ title: "Saved", duration: 1000 }));
  wait(600);
  fireEvent.pointerEnter(area());
  wait(5000);
  act(() => screen.getByRole("button").focus());
  fireEvent.pointerLeave(area());
  wait(5000);
  expect(area().textContent).toBe("Saved");

  act(() => screen.getByRole("button").blur());
  wait(399);
  expect(area().textContent).toBe("Saved");
  wait(1);
  expect(area().textContent).toBe("");
});

test("closing a focused message returns the focus and does not leave the others paused", () => {
  render(
    <>
      <input />
      <Toaster closeLabel="Schließen" />
    </>,
  );
  act(() => ["1", "2"].forEach((title) => toast({ title, duration: 1000 })));
  const input = screen.getByRole("textbox");
  act(() => input.focus());
  const close = screen.getAllByRole("button", { name: "Schließen" })[0]!;
  act(() => close.focus());

  fireEvent.click(close);
  expect(area().textContent).toBe("2");
  expect(document.activeElement).toBe(input);
  wait(1000);
  expect(area().textContent).toBe("");
});

test("stays with an infinite duration until its own function removes it", () => {
  render(<Toaster />);
  let remove = () => {};
  act(() => void (remove = toast({ title: "Offline", duration: Infinity })));
  wait(1_000_000);
  expect(area().textContent).toBe("Offline");
  act(() => remove());
  expect(area().textContent).toBe("");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<Toaster className="top-5" />);
  expect(area().classList.contains("top-5")).toBe(true);
  expect(area().classList.contains("astra:bottom-(--astra-toast-inset)")).toBe(true);

  rerender(<Toaster />);
  for (const severity of [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const) {
    let remove = () => {};
    act(() => void (remove = toast({ title: "Title", description: "Text", severity })));
    await expectOwnClasses([area(), ...area().querySelectorAll("*")]);
    act(() => remove());
  }
});
