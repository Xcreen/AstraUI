import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Label } from "../label/index.ts";
import { ComboBox, type ComboBoxProps } from "./index.ts";

// jsdom has neither layout nor popovers. Where the list opens is tested in playground/e2e.
Element.prototype.scrollIntoView = vi.fn();
HTMLElement.prototype.showPopover = vi.fn();
HTMLElement.prototype.hidePopover = vi.fn();

const options = [
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece", disabled: true },
  { value: "fr", label: "France" },
  { value: "it", label: "Italy" },
];

const input = () => screen.getByRole<HTMLInputElement>("combobox");
const type = (value: string) => fireEvent.change(input(), { target: { value } });
const press = (...keys: string[]) => keys.map((key) => fireEvent.keyDown(input(), { key }));
const listed = () => screen.queryAllByRole("option", { hidden: true }).map((option) => option.textContent);
const active = () => {
  const id = input().getAttribute("aria-activedescendant");
  return id && document.getElementById(id)?.textContent;
};
const submitted = () => new FormData(document.querySelector("form")!).get("country");

function setup(props: Partial<ComboBoxProps> = {}) {
  const onValueChange = vi.fn();
  render(
    <form>
      <ComboBox aria-label="Country" name="country" options={options} onValueChange={onValueChange} {...props} />
    </form>,
  );
  return onValueChange;
}

test("is a named combobox that passes on native props and the ref", () => {
  const ref = { current: null as HTMLInputElement | null };
  render(
    <>
      <Label htmlFor="country">Country</Label>
      <ComboBox ref={ref} id="country" required placeholder="Type a country" options={options} />
    </>,
  );
  expect(screen.getByRole("combobox", { name: "Country" })).toBe(ref.current);
  expect(input().required).toBe(true);
  expect(input().placeholder).toBe("Type a country");
  expect(input().getAttribute("aria-expanded")).toBe("false");
});

test("suggests what fits the text and submits the value of the chosen option", () => {
  const onValueChange = setup();
  type("G");
  expect(input().getAttribute("aria-expanded")).toBe("true");
  expect(listed()).toEqual(["Germany", "Greece"]);
  fireEvent.click(screen.getByRole("option", { name: "Germany", hidden: true }));
  expect(input().value).toBe("Germany");
  expect(input().getAttribute("aria-expanded")).toBe("false");
  expect(submitted()).toBe("de");
  expect(onValueChange.mock.calls).toEqual([["de"]]);
});

test("works with the keyboard and skips disabled options", () => {
  setup({ defaultValue: "de" });
  press("ArrowDown");
  expect(listed()).toHaveLength(4);
  expect(active()).toBe("Germany");
  press("ArrowDown");
  expect(active()).toBe("France");
  press("ArrowUp", "ArrowUp");
  expect(active()).toBe("Italy");
  const [notPrevented] = press("Enter");
  expect(notPrevented).toBe(false);
  expect(input().value).toBe("Italy");
  expect(submitted()).toBe("it");
});

test("Escape only closes the list, and reaches a dialog when the list is closed", () => {
  setup();
  type("It");
  expect(press("Escape", "Escape")).toEqual([false, true]);
  expect(input().value).toBe("It");
});

test("leaving the field takes an exact text, drops an unknown one and clears an empty one", () => {
  const onValueChange = setup();
  type("france");
  fireEvent.blur(input());
  expect(input().value).toBe("France");
  type("Narnia");
  fireEvent.blur(input());
  expect(input().value).toBe("France");
  type("");
  fireEvent.blur(input());
  expect(submitted()).toBe("");
  expect(onValueChange.mock.calls).toEqual([["fr"], [null]]);
});

test("Enter does not submit an unknown text", () => {
  setup();
  type("Narnia");
  expect(press("Enter", "Enter")).toEqual([false, true]);
  expect(input().value).toBe("");
});

test("accepts free text with allowCustom", () => {
  setup({ allowCustom: true });
  type("Narnia ");
  expect(input().getAttribute("aria-expanded")).toBe("false");
  expect(press("Enter")).toEqual([true]);
  expect(input().value).toBe("Narnia");
  expect(submitted()).toBe("Narnia");
});

test("keeps the label of a choice that later options no longer contain", () => {
  function Search() {
    const [found, setFound] = useState(options);
    return (
      <ComboBox
        aria-label="Country"
        filter={false}
        options={found}
        onInputValueChange={(text) => setFound(text === "x" ? [] : options)}
      />
    );
  }
  render(<Search />);
  type("anything");
  expect(listed()).toHaveLength(4);
  press("ArrowDown", "Enter");
  type("x");
  expect(screen.getByText("No results")).toBeTruthy();
  fireEvent.blur(input());
  expect(input().value).toBe("Germany");
});

test("shows that options are loading", () => {
  setup({ loading: true, loadingMessage: "Lädt…", options: [], allowCustom: true });
  type("a");
  expect(input().getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByText("Lädt…")).toBeTruthy();
});

test("a form reset restores the default", () => {
  setup({ defaultValue: "it" });
  type("france");
  press("Enter");
  expect(submitted()).toBe("fr");
  act(() => document.querySelector("form")!.reset());
  expect(input().value).toBe("Italy");
  expect(submitted()).toBe("it");
});

test("leaves the state to the parent when it is controlled", () => {
  const { rerender } = render(<ComboBox aria-label="Country" options={options} value="de" />);
  type("france");
  press("Enter");
  expect(input().value).toBe("Germany");
  rerender(<ComboBox aria-label="Country" options={options} value={null} />);
  expect(input().value).toBe("");
});

test("a read-only field does not open", () => {
  setup({ readOnly: true });
  fireEvent.click(input());
  press("ArrowDown");
  expect(input().getAttribute("aria-expanded")).toBe("false");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<ComboBox options={options} className="bg-amber-200" />);
  expect(input().classList.contains("bg-amber-200")).toBe(true);
  expect(input().classList.contains("astra:bg-content")).toBe(true);

  rerender(
    <>
      <ComboBox options={options} defaultValue="de" />
      <ComboBox options={options} size="small" variant="filled" invalid fluid />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
