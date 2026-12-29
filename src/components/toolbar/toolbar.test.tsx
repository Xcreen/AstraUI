import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Button } from "../button/index.ts";
import { ButtonGroup } from "../button-group/index.ts";
import { Checkbox } from "../checkbox/index.ts";
import { Input } from "../input/index.ts";
import { Toolbar } from "./index.ts";

// jsdom has no layout and does not know this function.
beforeAll(() => {
  Element.prototype.checkVisibility = function () {
    return !this.closest("[hidden]");
  };
});

const press = (key: string, init = {}) => fireEvent.keyDown(document.activeElement!, { key, ...init });
const focused = () => document.activeElement!.getAttribute("aria-label") ?? document.activeElement!.textContent;

test("arrow keys reach every usable tool, also inside groups", () => {
  render(
    <Toolbar aria-label="Document">
      <Button>Save</Button>
      <Button disabled>Undo</Button>
      <Button hidden>Hidden</Button>
      <ButtonGroup>
        <Button>Copy</Button>
        <Button as="a" href="/docs">
          Docs
        </Button>
      </ButtonGroup>
      <Checkbox aria-label="Preview" />
    </Toolbar>,
  );
  expect(screen.getByRole("toolbar", { name: "Document" })).toBeTruthy();
  screen.getByText("Save").focus();

  for (const [key, tool] of [
    ["ArrowRight", "Copy"],
    ["ArrowRight", "Docs"],
    ["ArrowRight", "Preview"],
    ["ArrowRight", "Save"],
    ["End", "Preview"],
    ["Home", "Save"],
    ["ArrowLeft", "Preview"],
  ]) {
    press(key);
    expect(focused()).toBe(tool);
  }
});

test("the Tab key leaves the toolbar from its edges", () => {
  render(
    <Toolbar>
      <Button>Save</Button>
      <Button>Copy</Button>
      <Button>Delete</Button>
    </Toolbar>,
  );

  // The browser moves on from the tool that has the focus after the event. jsdom does not do that.
  screen.getByText("Copy").focus();
  press("Tab");
  expect(focused()).toBe("Delete");
  screen.getByText("Copy").focus();
  press("Tab", { shiftKey: true });
  expect(focused()).toBe("Save");
});

test("a text field keeps its keys", () => {
  render(
    <Toolbar>
      <Input aria-label="Search" />
      <Button>Save</Button>
    </Toolbar>,
  );
  screen.getByRole("textbox").focus();

  for (const key of ["ArrowRight", "Home", "Tab"]) {
    expect(press(key)).toBe(true);
    expect(focused()).toBe("Search");
  }
});

test("leaves keys alone that a tool or the user has handled", () => {
  const onKeyDown = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  render(
    <Toolbar onKeyDown={onKeyDown}>
      <Button>Save</Button>
      <Button>Copy</Button>
    </Toolbar>,
  );
  screen.getByText("Save").focus();

  press("ArrowRight");
  expect(onKeyDown).toHaveBeenCalledOnce();
  expect(focused()).toBe("Save");
});

test("passes on native props and the ref, and adds className to its own classes", async () => {
  const ref = { current: null as HTMLDivElement | null };
  const { rerender } = render(<Toolbar ref={ref} id="tools" className="border-0" />);

  const toolbar = screen.getByRole("toolbar");
  expect(toolbar.id).toBe("tools");
  expect(ref.current).toBe(toolbar);
  expect(toolbar.classList.contains("border-0")).toBe(true);
  expect(toolbar.classList.contains("astra:border")).toBe(true);

  rerender(<Toolbar />);
  await expectOwnClasses([toolbar]);
});
