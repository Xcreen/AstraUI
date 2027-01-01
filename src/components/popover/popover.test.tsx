import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Button } from "../button/index.ts";
import { Popover } from "./index.ts";

// To jsdom, popovers are always closed. How they open and find their place is tested in playground/e2e.
function beforeToggle(element: HTMLElement, newState: "open" | "closed") {
  const event = createEvent("beforetoggle", element, { bubbles: false });
  fireEvent(element, Object.assign(event, { newState }));
}

test("is a named popover that passes on native props and the ref", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(
    <Popover ref={ref} id="filter" aria-label="Filter" lang="en">
      Content
    </Popover>,
  );

  const popover = screen.getByLabelText("Filter");
  expect(ref.current).toBe(popover);
  expect(popover.id).toBe("filter");
  expect(popover.lang).toBe("en");
  expect(popover.getAttribute("popover")).toBe("auto");
});

test("returns the focus to the button that opened it, but only if the focus is still inside", () => {
  const onBeforeToggle = vi.fn();
  render(
    <>
      <Button popoverTarget="filter">First</Button>
      <Button popoverTarget="filter">Second</Button>
      {/* Displayed, because nothing in a closed popover can take the focus. */}
      <Popover id="filter" aria-label="Filter" onBeforeToggle={onBeforeToggle} style={{ display: "block" }}>
        <Button>Inside</Button>
      </Popover>
      <Button>Outside</Button>
    </>,
  );
  const button = (name: string) => screen.getByText(name);
  const popover = screen.getByLabelText("Filter");

  button("Second").focus();
  beforeToggle(popover, "open");
  button("Inside").focus();
  expect(document.activeElement).toBe(button("Inside"));
  beforeToggle(popover, "closed");
  expect(document.activeElement).toBe(button("Second"));
  expect(onBeforeToggle).toHaveBeenCalledTimes(2);
  expect(popover.inert).toBe(true);

  beforeToggle(popover, "open");
  expect(popover.inert).toBe(false);
  button("Outside").focus();
  beforeToggle(popover, "closed");
  expect(document.activeElement).toBe(button("Outside"));
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container } = render(
    <>
      <Popover id="own" />
      {(["top", "bottom", "left", "right"] as const).flatMap((placement) =>
        (["slide", "spring", "reveal"] as const).map((animation) => (
          <Popover
            key={`${placement}-${animation}`}
            id={`${placement}-${animation}`}
            placement={placement}
            animation={animation}
          />
        )),
      )}
      <Popover id="none" animation="none" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);

  render(<Popover id="amber" aria-label="Amber" className="bg-amber-200" />);
  const { classList } = screen.getByLabelText("Amber");
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-content")).toBe(true);
});
