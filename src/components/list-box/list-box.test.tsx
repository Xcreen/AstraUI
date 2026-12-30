import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { ListBox } from "./index.ts";

// jsdom has no layout.
Element.prototype.scrollIntoView = vi.fn();

const options = [
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece" },
  { value: "fr", label: "France", disabled: true },
  { value: "it", label: "Italy" },
];

const list = () => screen.getByRole("listbox");
const press = (...keys: string[]) => keys.forEach((key) => fireEvent.keyDown(list(), { key }));
const click = (name: string) => fireEvent.click(screen.getByRole("option", { name }));
const selected = () => screen.queryAllByRole("option", { selected: true }).map((option) => option.textContent);
const active = () => {
  const id = list().getAttribute("aria-activedescendant");
  return id && document.getElementById(id)?.textContent;
};

test("is a named list that passes on native props and the ref", () => {
  const ref = { current: null as HTMLUListElement | null };
  render(<ListBox ref={ref} id="country" aria-label="Country" options={options} />);
  expect(screen.getByRole("listbox", { name: "Country" })).toBe(ref.current);
  expect(list().id).toBe("country");
});

test("selects one option by click and does not report the same one twice", () => {
  const onValueChange = vi.fn();
  render(<ListBox options={options} defaultValue="de" onValueChange={onValueChange} />);
  expect(selected()).toEqual(["Germany"]);
  click("Italy");
  click("Italy");
  click("France");
  expect(selected()).toEqual(["Italy"]);
  expect(onValueChange.mock.calls).toEqual([["it"]]);
});

test("selects several options with multiple", () => {
  const onValueChange = vi.fn();
  render(<ListBox multiple options={options} defaultValue={["it"]} onValueChange={onValueChange} />);
  expect(list().getAttribute("aria-multiselectable")).toBe("true");
  click("Germany");
  click("Italy");
  expect(selected()).toEqual(["Germany"]);
  expect(onValueChange.mock.calls).toEqual([[["it", "de"]], [["de"]]]);
});

test("leaves the state to the parent when it is controlled", () => {
  const { rerender } = render(<ListBox options={options} value={null} />);
  click("Germany");
  expect(selected()).toEqual([]);
  rerender(<ListBox options={options} value="gr" />);
  expect(selected()).toEqual(["Greece"]);
});

test("moves with the keyboard without selecting, skips disabled options and starts over", () => {
  render(<ListBox options={options} defaultValue="gr" />);
  press("ArrowDown");
  expect(active()).toBe("Italy");
  expect(selected()).toEqual(["Greece"]);
  press("ArrowDown");
  expect(active()).toBe("Germany");
  press("ArrowUp");
  expect(active()).toBe("Italy");
  press("Home");
  expect(active()).toBe("Germany");
  press("End", "Enter");
  expect(selected()).toEqual(["Italy"]);
  fireEvent.blur(list());
  expect(active()).toBe(null);
});

test("finds options by their first letters", () => {
  vi.useFakeTimers();
  render(<ListBox options={options} />);
  press("g");
  expect(active()).toBe("Germany");
  press("g");
  expect(active()).toBe("Greece");
  vi.advanceTimersByTime(1000);
  press("g", "r", "e");
  expect(active()).toBe("Greece");
  vi.advanceTimersByTime(1000);
  press("f");
  expect(active()).toBe("Greece");
  vi.useRealTimers();
});

test("a disabled list has no usable option and is not in the tab order", () => {
  const onValueChange = vi.fn();
  render(<ListBox disabled options={options} onValueChange={onValueChange} />);
  click("Germany");
  press("ArrowDown", "Enter");
  expect(onValueChange).not.toHaveBeenCalled();
  expect(list().getAttribute("aria-disabled")).toBe("true");
  expect(list().hasAttribute("tabindex")).toBe(false);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<ListBox options={options} className="bg-amber-200" />);
  expect(list().classList.contains("bg-amber-200")).toBe(true);
  expect(list().classList.contains("astra:bg-content")).toBe(true);

  rerender(
    <>
      <ListBox options={options} defaultValue="de" />
      <ListBox options={options} size="small" />
      <ListBox options={options} size="large" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
