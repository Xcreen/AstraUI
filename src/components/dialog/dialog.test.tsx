import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import "../../utils/native-dialog.test.helper.ts";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Dialog } from "./index.ts";

const dialog = () => screen.getByRole<HTMLDialogElement>("dialog");

test("exists only while open and is named by its title", () => {
  const { rerender } = render(
    <Dialog open={false} onOpenChange={vi.fn()} title="Details">
      Text
    </Dialog>,
  );
  expect(document.querySelector("dialog")).toBeNull();

  rerender(
    <Dialog open onOpenChange={vi.fn()} title="Details">
      Text
    </Dialog>,
  );
  expect(screen.getByRole<HTMLDialogElement>("dialog", { name: "Details" }).open).toBe(true);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Details");
});

test("asks the parent to close, but stays open until the prop changes", () => {
  const onOpenChange = vi.fn();
  render(<Dialog open onOpenChange={onOpenChange} aria-label="Details" closeLabel="Schließen" />);

  fireEvent.click(screen.getByRole("button", { name: "Schließen" }));
  expect(fireEvent(dialog(), new Event("cancel", { cancelable: true }))).toBe(false);
  expect(onOpenChange.mock.calls).toEqual([[false], [false]]);
  expect(dialog().open).toBe(true);
});

test("reopens when the browser closed it without asking, so that only the prop decides", () => {
  const onOpenChange = vi.fn();
  render(<Dialog open onOpenChange={onOpenChange} aria-label="Details" />);

  const element = dialog();
  element.close();
  fireEvent(element, new Event("close"));
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(element.open).toBe(true);
});

test("leaves an Escape alone that something inside already used", () => {
  const onOpenChange = vi.fn();
  render(
    <Dialog open onOpenChange={onOpenChange} aria-label="Details">
      <input onKeyDown={(event) => event.preventDefault()} />
      <textarea />
    </Dialog>,
  );

  const [used, unused] = screen.getAllByRole("textbox");
  fireEvent.keyDown(used!, { key: "Escape" });
  expect(onOpenChange).not.toHaveBeenCalled();
  fireEvent.keyDown(unused!, { key: "Escape" });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
});

test("ignores the cancel event of a file input inside", () => {
  const onOpenChange = vi.fn();
  render(
    <Dialog open onOpenChange={onOpenChange} aria-label="Upload">
      <input type="file" data-testid="file" />
    </Dialog>,
  );

  fireEvent(screen.getByTestId("file"), new Event("cancel", { bubbles: true }));
  expect(onOpenChange).not.toHaveBeenCalled();
});

test("locks the page until the last open dialog is gone, in any order", () => {
  const { overflow } = document.documentElement.style;
  const dialogs = (outer: boolean, inner: boolean) => (
    <>
      <Dialog open={outer} onOpenChange={vi.fn()} aria-label="Outer" />
      <Dialog open={inner} onOpenChange={vi.fn()} aria-label="Inner" />
    </>
  );
  const { rerender } = render(dialogs(true, true));
  expect(document.documentElement.style.overflow).toBe("hidden");
  rerender(dialogs(false, true));
  expect(document.documentElement.style.overflow).toBe("hidden");
  rerender(dialogs(false, false));
  expect(document.documentElement.style.overflow).toBe(overflow);
});

test("passes native props and the ref to the dialog", () => {
  const ref = { current: null as HTMLDialogElement | null };
  render(<Dialog open onOpenChange={vi.fn()} ref={ref} role="alertdialog" closedby="any" aria-label="Delete?" />);

  const element = screen.getByRole("alertdialog", { name: "Delete?" });
  expect(ref.current).toBe(element);
  expect(element.getAttribute("closedby")).toBe("any");
});

test("stays until its transitions are over, and does not ask again meanwhile", async () => {
  class Transition {
    finish = () => {};
    finished = new Promise<void>((resolve) => (this.finish = resolve));
  }
  vi.stubGlobal("CSSTransition", Transition);
  const onOpenChange = vi.fn();
  const rendered = (open: boolean) => (
    <Dialog open={open} onOpenChange={onOpenChange} aria-label="Details">
      Text
    </Dialog>
  );
  const { rerender } = render(rendered(true));
  const element = dialog();
  const close = () => {
    const transition = new Transition();
    // The second one is an endless animation from className.
    element.getAnimations = () => [transition, { finished: new Promise(() => {}) }] as unknown as Animation[];
    rerender(rendered(false));
    return () => act(async () => transition.finish());
  };

  const finishFirst = close();
  expect(element.open).toBe(true);
  expect(element.hasAttribute("inert")).toBe(true);
  fireEvent(element, new Event("cancel", { cancelable: true }));
  expect(onOpenChange).not.toHaveBeenCalled();

  rerender(rendered(true));
  await finishFirst();
  expect(dialog()).toBe(element);
  expect(element.hasAttribute("inert")).toBe(false);

  await close()();
  expect(document.querySelector("dialog")).toBeNull();
  vi.unstubAllGlobals();
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<Dialog open onOpenChange={vi.fn()} title="Details" className="bg-amber-200" />);
  expect(dialog().classList.contains("bg-amber-200")).toBe(true);
  expect(dialog().classList.contains("astra:bg-content")).toBe(true);

  rerender(<Dialog open onOpenChange={vi.fn()} title="Details" actions="Save" />);
  expect(dialog().textContent).toBe("DetailsSave");
  await expectOwnClasses([dialog(), ...dialog().querySelectorAll("*")]);

  for (const animation of ["slide", "spring", "reveal", "none"] as const) {
    rerender(<Dialog open onOpenChange={vi.fn()} title="Details" animation={animation} />);
    await expectOwnClasses([dialog()]);
  }
});
