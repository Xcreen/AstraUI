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
/** Messages behind the third one are in the page too, but `inert`. */
const shown = () => [...area().children].filter((room) => !room.hasAttribute("inert")).map((room) => room.textContent);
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

test("shows the three newest, and the time of the others only runs while they are among them", () => {
  render(<Toaster />);
  act(() => void toast({ title: "1", duration: 1000 }));
  wait(400);
  act(() => ["2", "3", "4"].forEach((title) => toast({ title, duration: 1000 })));
  expect(shown()).toEqual(["2", "3", "4"]);
  wait(1000);
  expect(shown()).toEqual(["1"]);
  wait(599);
  expect(shown()).toEqual(["1"]);
  wait(1);
  expect(area().textContent).toBe("");
});

test("the duration of the Toaster is for all messages without their own", () => {
  render(<Toaster duration={2000} />);
  act(() => void toast({ title: "1" }));
  act(() => void toast({ title: "2", duration: 1000 }));
  wait(1000);
  expect(shown()).toEqual(["1"]);
  wait(999);
  expect(shown()).toEqual(["1"]);
  wait(1);
  expect(shown()).toEqual([]);
});

test("stays until its closing animation is over, but cannot be used any more", async () => {
  let finish = () => {};
  const finished = new Promise<void>((resolve) => (finish = resolve));
  class Transition {
    finished = finished;
  }
  vi.stubGlobal("CSSTransition", Transition);
  HTMLElement.prototype.getAnimations = () => [new Transition()] as unknown as Animation[];
  try {
    render(<Toaster />);
    act(() => ["1", "2"].forEach((title) => toast({ title, duration: Infinity })));
    fireEvent.click(screen.getAllByRole("button")[1]!);
    expect(area().textContent).toBe("12");
    expect(shown()).toEqual(["1"]);

    await act(async () => finish());
    expect(area().textContent).toBe("1");
  } finally {
    Reflect.deleteProperty(HTMLElement.prototype, "getAnimations");
    vi.unstubAllGlobals();
  }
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

test("a filled message has the color of its severity as background and no other colors on it", () => {
  render(<Toaster />);
  act(() => void toast({ title: "Saved", description: "All good", variant: "filled", severity: "success" }));
  const message = screen.getByText("Saved").closest("[tabindex]")!;
  expect(message.classList.contains("astra:bg-success")).toBe(true);
  expect(message.classList.contains("astra:bg-content")).toBe(false);
  expect(screen.getByText("Saved").className).not.toContain("astra:text-");
  expect(screen.getByText("All good").className).not.toContain("astra:text-");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<Toaster className="w-80" />);
  expect(area().classList.contains("w-80")).toBe(true);
  expect(area().classList.contains("astra:w-(--astra-toast-width)")).toBe(true);

  rerender(<Toaster />);
  for (const variant of [undefined, "filled"] as const) {
    for (const severity of [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const) {
      let remove = () => {};
      act(() => void (remove = toast({ title: "Title", description: "Text", variant, severity })));
      await expectOwnClasses([area(), ...area().querySelectorAll("*")]);
      act(() => remove());
    }
  }

  act(() => ["1", "2", "3", "4"].forEach((title) => toast({ title, action: title })));
  await expectOwnClasses([...area().querySelectorAll("*")]);
  fireEvent.pointerEnter(area());
  for (const side of ["left", "center", "right"] as const) {
    rerender(<Toaster position={`top-${side}`} />);
    await expectOwnClasses([area(), ...area().querySelectorAll("*")]);
    rerender(<Toaster position={`bottom-${side}`} />);
    await expectOwnClasses([area(), ...area().querySelectorAll("*")]);
  }
});
