import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { ToggleButton } from "../toggle-button/index.ts";
import { ToggleButtonGroup } from "./index.ts";

const buttons = ["left", "center", "right"].map((value) => (
  <ToggleButton key={value} value={value}>
    {value}
  </ToggleButton>
));

const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const pressed = () => screen.queryAllByRole("button", { pressed: true }).map((button) => button.textContent);

test("is a named group that passes on native props and the ref", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(
    <ToggleButtonGroup ref={ref} aria-label="Alignment" id="alignment" className="gap-2">
      {buttons}
    </ToggleButtonGroup>,
  );

  const group = screen.getByRole("group", { name: "Alignment" });
  expect(group.id).toBe("alignment");
  expect(group.classList.contains("gap-2")).toBe(true);
  expect(ref.current).toBe(group);
});

test("has one pressed button at a time, or none", () => {
  const onValueChange = vi.fn();
  render(
    <ToggleButtonGroup defaultValue="left" onValueChange={onValueChange}>
      {buttons}
    </ToggleButtonGroup>,
  );

  expect(pressed()).toEqual(["left"]);
  click("right");
  expect(pressed()).toEqual(["right"]);
  click("right");
  expect(pressed()).toEqual([]);
  expect(onValueChange.mock.calls).toEqual([["right"], [null]]);
});

test("has several pressed buttons with multiple", () => {
  const onValueChange = vi.fn();
  render(
    <ToggleButtonGroup multiple defaultValue={["right"]} onValueChange={onValueChange}>
      {buttons}
    </ToggleButtonGroup>,
  );

  click("left");
  expect(pressed()).toEqual(["left", "right"]);
  click("right");
  click("left");
  expect(pressed()).toEqual([]);
  expect(onValueChange.mock.calls).toEqual([[["right", "left"]], [["left"]], [[]]]);
});

test.each([
  { defaultValue: "left" },
  { multiple: true as const, defaultValue: ["left"] },
])("keeps the last pressed button with allowEmpty={false}, %o", (selection) => {
  const onValueChange = vi.fn();
  render(
    <ToggleButtonGroup {...selection} allowEmpty={false} onValueChange={onValueChange}>
      {buttons}
    </ToggleButtonGroup>,
  );

  click("left");
  expect(pressed()).toEqual(["left"]);
  expect(onValueChange).not.toHaveBeenCalled();
  click("right");
  expect(onValueChange).toHaveBeenCalledOnce();
});

test("switching to single selection keeps only the first value in selection order", () => {
  const onValueChange = vi.fn();
  const { rerender } = render(
    <ToggleButtonGroup multiple defaultValue={["right", "left"]} onValueChange={onValueChange}>
      {buttons}
    </ToggleButtonGroup>,
  );
  expect(pressed()).toEqual(["left", "right"]);

  rerender(<ToggleButtonGroup onValueChange={onValueChange}>{buttons}</ToggleButtonGroup>);
  expect(pressed()).toEqual(["right"]);
  expect(onValueChange).not.toHaveBeenCalled();
  rerender(<ToggleButtonGroup multiple onValueChange={onValueChange}>{buttons}</ToggleButtonGroup>);
  expect(pressed()).toEqual(["right"]);
  click("center");
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["right", "center"]);
});

test("leaves the state to the parent when controlled, also with null", () => {
  const onValueChange = vi.fn();
  const group = (value: string | null) => (
    <ToggleButtonGroup value={value} onValueChange={onValueChange}>
      {buttons}
    </ToggleButtonGroup>
  );
  const { rerender } = render(group(null));

  click("left");
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("left");
  expect(pressed()).toEqual([]);

  rerender(group("left"));
  expect(pressed()).toEqual(["left"]);
  rerender(group(null));
  expect(pressed()).toEqual([]);
});

test("hands its look to the buttons, whose own props win", () => {
  render(
    <>
      <ToggleButtonGroup variant="outlined" size="small" raised rounded disabled>
        <span>
          <ToggleButton value="group">In the group</ToggleButton>
        </span>
        <ToggleButton value="own" variant="text" size="large" raised={false} rounded={false} disabled={false}>
          Own
        </ToggleButton>
      </ToggleButtonGroup>
      <ToggleButton variant="outlined" size="small" raised rounded>
        Same as group
      </ToggleButton>
      <ToggleButton variant="text" size="large">
        Same as own
      </ToggleButton>
    </>,
  );

  const inGroup = screen.getByText<HTMLButtonElement>("In the group");
  expect(inGroup.className).toBe(screen.getByText("Same as group").className);
  expect(inGroup.disabled).toBe(true);
  const own = screen.getByText<HTMLButtonElement>("Own");
  expect(own.className).toBe(screen.getByText("Same as own").className);
  expect(own.disabled).toBe(false);
});

test("a button without a value is not part of the selection", () => {
  const onValueChange = vi.fn();
  render(
    <ToggleButtonGroup defaultValue="left" onValueChange={onValueChange}>
      {buttons}
      <ToggleButton>wrap</ToggleButton>
    </ToggleButtonGroup>,
  );

  click("wrap");
  expect(pressed()).toEqual(["left", "wrap"]);
  expect(onValueChange).not.toHaveBeenCalled();
});

test("value and onValueChange fit the selection mode", () => {
  // @ts-expect-error several values need multiple
  void (<ToggleButtonGroup value={["left"]} />);
  // @ts-expect-error multiple needs an array
  void (<ToggleButtonGroup multiple value="left" />);
  void (<ToggleButtonGroup multiple onValueChange={(value) => value.join()} />);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<ToggleButtonGroup className="gap-2" />);
  expect(screen.getByRole("group").classList.contains("gap-2")).toBe(true);

  rerender(<ToggleButtonGroup variant="outlined" />);
  await expectOwnClasses([screen.getByRole("group")]);
});
