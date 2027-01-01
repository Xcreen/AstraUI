import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import "../../utils/native-dialog.test.helper.ts";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Drawer } from "./index.ts";

test("is a modal dialog that asks the parent to close", () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(<Drawer open onOpenChange={onOpenChange} title="Filter" />);

  const drawer = screen.getByRole<HTMLDialogElement>("dialog", { name: "Filter" });
  expect(drawer.open).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);

  rerender(<Drawer open={false} onOpenChange={onOpenChange} title="Filter" />);
  expect(document.querySelector("dialog")).toBeNull();
});

test("closes on a click outside unless told otherwise", () => {
  const { rerender } = render(<Drawer open onOpenChange={vi.fn()} aria-label="Filter" />);
  expect(screen.getByRole("dialog").getAttribute("closedby")).toBe("any");
  rerender(<Drawer open onOpenChange={vi.fn()} aria-label="Filter" closedby="closerequest" />);
  expect(screen.getByRole("dialog").getAttribute("closedby")).toBe("closerequest");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<Drawer open onOpenChange={vi.fn()} aria-label="Filter" className="w-96" />);
  const drawer = screen.getByRole("dialog");
  expect(drawer.classList.contains("w-96")).toBe(true);
  expect(drawer.classList.contains("astra:w-(--astra-drawer-width)")).toBe(true);

  for (const position of ["left", "right"] as const) {
    rerender(<Drawer open onOpenChange={vi.fn()} title="Filter" position={position} />);
    await expectOwnClasses([drawer, ...drawer.querySelectorAll("*")]);
    rerender(<Drawer open onOpenChange={vi.fn()} title="Filter" position={position} animation="reveal" />);
    await expectOwnClasses([drawer]);
  }
});
