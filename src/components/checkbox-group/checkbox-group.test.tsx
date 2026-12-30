import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Checkbox } from "../checkbox/index.ts";
import { CheckboxGroup } from "./index.ts";

const options = ["news", "offers", "events"].map((value) => (
  <Checkbox key={value} value={value}>
    {value}
  </Checkbox>
));

const boxes = () => screen.getAllByRole<HTMLInputElement>("checkbox");
const checked = () =>
  boxes()
    .filter((box) => box.checked)
    .map((box) => box.value);
const click = (name: string) => fireEvent.click(screen.getByRole("checkbox", { name }));

test("is a named and described group that passes on native props and the ref", () => {
  const ref = { current: null as HTMLFieldSetElement | null };
  render(
    <CheckboxGroup ref={ref} legend="Topics" description="By email." error="Choose one." id="topics">
      {options}
    </CheckboxGroup>,
  );

  const group = screen.getByRole("group", { name: "Topics", description: "By email. Choose one." });
  expect(group.id).toBe("topics");
  expect(ref.current).toBe(group);
});

test("keeps the list of values itself", () => {
  const onValueChange = vi.fn();
  render(
    <CheckboxGroup defaultValue={["offers"]} onValueChange={onValueChange}>
      {options}
    </CheckboxGroup>,
  );

  expect(checked()).toEqual(["offers"]);
  click("news");
  expect(checked()).toEqual(["news", "offers"]);
  click("offers");
  expect(checked()).toEqual(["news"]);
  expect(onValueChange.mock.calls).toEqual([[["offers", "news"]], [["news"]]]);
});

test("leaves the state to the parent when controlled", () => {
  const onValueChange = vi.fn();
  const group = (value: string[]) => (
    <CheckboxGroup value={value} onValueChange={onValueChange}>
      {options}
    </CheckboxGroup>
  );
  const { rerender } = render(group([]));

  click("news");
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(["news"]);
  expect(checked()).toEqual([]);
  rerender(group(["news"]));
  expect(checked()).toEqual(["news"]);
});

test("requires at least one checkbox", () => {
  render(
    <form data-testid="form">
      <CheckboxGroup required>{options}</CheckboxGroup>
    </form>,
  );
  const form = screen.getByTestId<HTMLFormElement>("form");

  expect(form.checkValidity()).toBe(false);
  click("events");
  expect(form.checkValidity()).toBe(true);
  click("events");
  expect(form.checkValidity()).toBe(false);
});

test("is sent and reset with its form", () => {
  render(
    <form data-testid="form">
      <CheckboxGroup name="topics" defaultValue={["news"]}>
        {options}
      </CheckboxGroup>
    </form>,
  );
  const form = screen.getByTestId<HTMLFormElement>("form");
  const sent = () => new FormData(form).getAll("topics");

  click("offers");
  expect(sent()).toEqual(["news", "offers"]);
  act(() => form.reset());
  expect(sent()).toEqual(["news"]);
  // The group knows about it as well.
  click("events");
  expect(sent()).toEqual(["news", "events"]);
});

test("hands its look to the checkboxes, whose own props win", () => {
  render(
    <CheckboxGroup legend="Topics" invalid size="small" name="topics">
      <Checkbox value="group">Group</Checkbox>
      <Checkbox value="own" invalid={false} size="large" name="other">
        Own
      </Checkbox>
    </CheckboxGroup>,
  );

  const [group, own] = boxes();
  expect(group.getAttribute("aria-invalid")).toBe("true");
  expect(own.getAttribute("aria-invalid")).toBe("false");
  expect([group.name, own.name]).toEqual(["topics", "other"]);
  expect(screen.getByText("Topics").classList.contains("astra:text-control-sm")).toBe(true);
  expect(group.closest("div")!.classList.contains("astra:text-control-sm")).toBe(true);
  expect(own.closest("div")!.classList.contains("astra:text-control-lg")).toBe(true);
});

test("a checkbox without a value is not part of the selection", () => {
  const onValueChange = vi.fn();
  render(
    <CheckboxGroup name="topics" required onValueChange={onValueChange}>
      <Checkbox>All</Checkbox>
      {options}
    </CheckboxGroup>,
  );

  click("All");
  expect(boxes()[0].checked).toBe(true);
  expect(boxes()[0].name).toBe("");
  expect(boxes()[0].required).toBe(false);
  expect(onValueChange).not.toHaveBeenCalled();
});

test("every class of its own exists, and className is added", async () => {
  render(<CheckboxGroup legend="Topics" required className="gap-1" />);
  expect(screen.getByRole("group").classList.contains("gap-1")).toBe(true);
  await expectOwnClasses([...document.querySelectorAll("legend")]);
});
