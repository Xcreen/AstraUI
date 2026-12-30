import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Menu, MenuItem } from "./index.ts";

// To jsdom, popovers are always closed. Opening, Escape and the focus return are tested in playground/e2e.
const hidePopover = vi.fn();
HTMLElement.prototype.hidePopover = hidePopover;

const menu = () => screen.getByRole("menu", { hidden: true });
const press = (key: string) => fireEvent.keyDown(document.activeElement!, { key });
const focused = () => document.activeElement?.textContent;

function open() {
  const event = createEvent("toggle", menu(), { bubbles: false });
  fireEvent(menu(), Object.assign(event, { newState: "open" }));
}

function setup(onClick = vi.fn()) {
  render(
    // Displayed, because nothing in a closed popover can take the focus.
    <Menu id="actions" aria-label="Actions" lang="en" style={{ display: "block" }}>
      <MenuItem onClick={onClick}>Edit</MenuItem>
      <MenuItem disabled>Export</MenuItem>
      <hr />
      <MenuItem as="a" href="#move">
        Move
      </MenuItem>
      <MenuItem>Delete</MenuItem>
    </Menu>,
  );
  open();
  return onClick;
}

test("is a menu of buttons and links that passes on native props", () => {
  setup();
  expect(menu().id).toBe("actions");
  expect(menu().getAttribute("aria-label")).toBe("Actions");
  expect(menu().lang).toBe("en");
  const items = screen.getAllByRole("menuitem", { hidden: true });
  expect(items.map((item) => item.tagName)).toEqual(["BUTTON", "BUTTON", "A", "BUTTON"]);
  expect(items[0].getAttribute("type")).toBe("button");
  expect(items[2].hasAttribute("type")).toBe(false);
});

test("focuses the first item and moves with the keyboard, past disabled items and from end to start", () => {
  setup();
  expect(focused()).toBe("Edit");
  press("ArrowDown");
  expect(focused()).toBe("Move");
  press("End");
  expect(focused()).toBe("Delete");
  press("ArrowDown");
  expect(focused()).toBe("Edit");
  press("ArrowUp");
  expect(focused()).toBe("Delete");
  press("m");
  expect(focused()).toBe("Move");
});

test("closes before the item's own onClick runs, and on Tab", () => {
  hidePopover.mockClear();
  const onClick = setup();
  fireEvent.click(menu());
  expect(hidePopover).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Edit"));
  expect(hidePopover.mock.invocationCallOrder[0]).toBeLessThan(onClick.mock.invocationCallOrder[0]);
  press("Tab");
  expect(hidePopover).toHaveBeenCalledTimes(2);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(
    <Menu id="amber" className="bg-amber-200">
      <MenuItem className="text-amber-950">Amber</MenuItem>
    </Menu>,
  );
  expect(menu().classList.contains("bg-amber-200")).toBe(true);
  expect(screen.getByText("Amber").classList.contains("text-amber-950")).toBe(true);

  rerender(
    <Menu id="own">
      <MenuItem>Own</MenuItem>
      <MenuItem severity="danger">Delete</MenuItem>
    </Menu>,
  );
  expect(screen.getByText("Own").classList.contains("astra:text-danger-text")).toBe(false);
  expect(screen.getByText("Delete").classList.contains("astra:text-danger-text")).toBe(true);
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
