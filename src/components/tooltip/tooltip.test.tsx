import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Button } from "../button/index.ts";
import { Tooltip } from "./index.ts";

// jsdom has no popovers. Where it opens and how the pointer reaches it is tested in playground/e2e.
const showPopover = vi.fn();
const hidePopover = vi.fn();
HTMLElement.prototype.showPopover = showPopover;
HTMLElement.prototype.hidePopover = hidePopover;

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

const button = (name: string) => screen.getByRole("button", { name });
const wait = () => act(() => vi.advanceTimersByTime(1000));

function setup() {
  return render(
    <>
      <Button aria-describedby="hint copy-tip">Copy</Button>
      <Button>Other</Button>
      <Tooltip id="copy-tip">Copies the link</Tooltip>
    </>,
  );
}

test("describes its trigger and passes on native props and the ref", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(
    <Tooltip ref={ref} id="copy-tip" lang="en">
      Copies the link
    </Tooltip>,
  );
  const tooltip = screen.getByRole("tooltip", { hidden: true });
  expect(ref.current).toBe(tooltip);
  expect(tooltip.id).toBe("copy-tip");
  expect(tooltip.lang).toBe("en");
});

test("shows after a moment of hovering, and hides when the pointer leaves", () => {
  setup();
  fireEvent.pointerOver(button("Copy"));
  expect(showPopover).not.toHaveBeenCalled();
  wait();
  expect(showPopover.mock.calls).toEqual([[{ source: button("Copy") }]]);

  fireEvent.pointerOver(screen.getByRole("tooltip", { hidden: true }));
  wait();
  expect(hidePopover).not.toHaveBeenCalled();
  fireEvent.pointerOver(button("Other"));
  wait();
  expect(hidePopover).toHaveBeenCalledOnce();
});

test("does not show when the pointer only passes by, or for a finger", () => {
  setup();
  fireEvent.pointerOver(button("Copy"));
  fireEvent.pointerOver(button("Other"));
  wait();
  fireEvent.pointerOver(button("Copy"), { pointerType: "touch" });
  wait();
  expect(showPopover).not.toHaveBeenCalled();
});

test("a click hides it", () => {
  setup();
  fireEvent.pointerOver(button("Copy"));
  wait();
  fireEvent.pointerDown(button("Copy"));
  expect(hidePopover).toHaveBeenCalledOnce();
});

test("Escape hides it and reaches a dialog only when it is hidden", () => {
  setup();
  fireEvent.pointerOver(button("Copy"));
  wait();
  expect(fireEvent.keyDown(document.body, { key: "Escape" })).toBe(false);
  expect(hidePopover).toHaveBeenCalledOnce();
  expect(fireEvent.keyDown(document.body, { key: "Escape" })).toBe(true);
});

test("stops listening when it is removed", () => {
  const { unmount } = setup();
  fireEvent.pointerOver(button("Copy"));
  unmount();
  wait();
  expect(showPopover).not.toHaveBeenCalled();
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Tooltip id="amber" className="bg-amber-200" />);
  const { classList } = screen.getByRole("tooltip", { hidden: true });
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-contrast")).toBe(true);

  rerender(
    <>
      {(["top", "bottom", "left", "right"] as const).map((placement) => (
        <Tooltip key={placement} id={placement} placement={placement} />
      ))}
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
