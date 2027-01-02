import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Button } from "../button/index.ts";
import { ToggleButton } from "./index.ts";

const isPressed = () => screen.getByRole("button").getAttribute("aria-pressed") === "true";

test("keeps its own state and reports it", () => {
  const onPressedChange = vi.fn();
  const onClick = vi.fn();
  render(
    <ToggleButton onPressedChange={onPressedChange} onClick={onClick}>
      Like
    </ToggleButton>,
  );

  expect(isPressed()).toBe(false);
  fireEvent.click(screen.getByRole("button"));
  expect(isPressed()).toBe(true);
  fireEvent.click(screen.getByRole("button"));
  expect(isPressed()).toBe(false);
  expect(onPressedChange.mock.calls).toEqual([[true], [false]]);
  expect(onClick).toHaveBeenCalledTimes(2);
});

test("can start pressed", () => {
  render(<ToggleButton defaultPressed>Like</ToggleButton>);

  expect(isPressed()).toBe(true);
});

test("leaves the state to the parent when controlled", () => {
  const onPressedChange = vi.fn();
  const { rerender } = render(<ToggleButton pressed={false} onPressedChange={onPressedChange} />);

  fireEvent.click(screen.getByRole("button"));
  expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(isPressed()).toBe(false);

  rerender(<ToggleButton pressed onPressedChange={onPressedChange} />);
  expect(isPressed()).toBe(true);
});

test.each([{ disabled: true }, { loading: true }, { "aria-disabled": true }, { "aria-disabled": "true" }] as const)(
  "does not toggle with %o",
  (props) => {
    const onPressedChange = vi.fn();
    render(<ToggleButton {...props} onPressedChange={onPressedChange} />);

    fireEvent.click(screen.getByRole("button"));
    expect(isPressed()).toBe(false);
    expect(onPressedChange).not.toHaveBeenCalled();
  },
);

test.each([false, "false"] as const)("aria-disabled=%j allows activation", (state) => {
  const onPressedChange = vi.fn();
  render(<ToggleButton aria-disabled={state} onPressedChange={onPressedChange} />);

  fireEvent.click(screen.getByRole("button"));
  expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(true);
});

test("shows its variant until it is pressed, then highlights the selection", () => {
  render(
    <>
      <ToggleButton variant="outlined" size="small">
        Toggle
      </ToggleButton>
      <Button variant="outlined" severity="secondary" size="small">
        Off
      </Button>
    </>,
  );
  const toggle = screen.getByText("Toggle");
  expect(toggle.className).toBe(screen.getByText("Off").className);
  fireEvent.click(toggle);
  expect(toggle.classList.contains("astra:bg-highlight")).toBe(true);
  expect(toggle.classList.contains("astra:bg-primary-action")).toBe(false);
  fireEvent.click(toggle);
  expect(toggle.className).toBe(screen.getByText("Off").className);
});

test("passes on native props and the ref, and does not submit forms", () => {
  const ref = { current: null as HTMLButtonElement | null };
  render(
    <ToggleButton ref={ref} id="like" type={undefined} iconOnly aria-label="Like">
      <svg />
    </ToggleButton>,
  );

  const button = screen.getByRole("button", { name: "Like" });
  expect(button.id).toBe("like");
  expect(button.getAttribute("type")).toBe("button");
  expect(ref.current).toBe(button);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<ToggleButton className="bg-amber-200" />);
  const { classList } = screen.getByRole("button");
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-secondary")).toBe(true);

  rerender(<ToggleButton pressed />);
  await expectOwnClasses([screen.getByRole("button")]);
});
