import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Label } from "../label/index.ts";
import { Select } from "./index.ts";

// jsdom has neither layout nor popovers. Opening and the keyboard are tested in playground/e2e.
Element.prototype.scrollIntoView = vi.fn();
HTMLElement.prototype.hidePopover = vi.fn();

const options = [
  { value: "de", label: "Germany" },
  { value: "fr", label: "France", disabled: true },
  { value: "it", label: "Italy" },
];

const trigger = () => screen.getByRole<HTMLButtonElement>("combobox");
const click = (label: string) => fireEvent.click(screen.getByRole("option", { name: label, hidden: true }));
const submitted = () => new FormData(document.querySelector("form")!).getAll("country");

test("is a named combobox that passes on native props and the ref", () => {
  const ref = { current: null as HTMLButtonElement | null };
  render(
    <>
      <Label htmlFor="country">Country</Label>
      <Select ref={ref} id="country" aria-describedby="hint" options={options} placeholder="Choose a country" />
    </>,
  );
  expect(screen.getByRole("combobox", { name: "Country" })).toBe(ref.current);
  expect(trigger().getAttribute("aria-describedby")).toBe("hint");
  expect(trigger().getAttribute("aria-expanded")).toBe("false");
  expect(trigger().textContent).toBe("Choose a country");
});

test("shows and submits the chosen option", () => {
  const onValueChange = vi.fn();
  render(
    <form>
      <Select name="country" aria-label="Country" options={options} onValueChange={onValueChange} />
    </form>,
  );
  expect(submitted()).toEqual([]);
  click("Italy");
  expect(trigger().textContent).toBe("Italy");
  expect(submitted()).toEqual(["it"]);
  expect(onValueChange.mock.calls).toEqual([["it"]]);
});

test("submits several values, and a form reset restores the default", () => {
  render(
    <form>
      <Select multiple name="country" aria-label="Country" options={options} defaultValue={["it"]} />
    </form>,
  );
  click("Germany");
  expect(trigger().textContent).toBe("Italy, Germany");
  expect(submitted()).toEqual(["it", "de"]);

  const form = document.querySelector("form")!;
  act(() => form.reset());
  expect(trigger().textContent).toBe("Italy");
  expect(submitted()).toEqual(["it"]);
  // Again without a change of state in between.
  act(() => form.reset());
  expect(submitted()).toEqual(["it"]);
});

test("a missing required value blocks the form and marks the field", () => {
  render(
    <form>
      <Label htmlFor="country">Country</Label>
      <Select required id="country" name="country" options={options} />
    </form>,
  );
  const form = document.querySelector("form")!;
  expect(trigger().hasAttribute("aria-invalid")).toBe(false);
  act(() => void expect(form.checkValidity()).toBe(false));
  expect(trigger().getAttribute("aria-invalid")).toBe("true");
  expect(trigger().getAttribute("aria-required")).toBe("true");

  click("Germany");
  expect(form.checkValidity()).toBe(true);
  expect(trigger().hasAttribute("aria-invalid")).toBe(false);
});

test("a disabled select is not submitted", () => {
  render(
    <form>
      <Select disabled name="country" aria-label="Country" options={options} defaultValue="de" />
    </form>,
  );
  expect(trigger().disabled).toBe(true);
  expect(submitted()).toEqual([]);
});

test("leaves the state to the parent when it is controlled", () => {
  const onValueChange = vi.fn();
  const props = { "aria-label": "Country", options, onValueChange };
  const { rerender } = render(<Select {...props} value="de" />);
  click("Italy");
  expect(onValueChange.mock.calls).toEqual([["it"]]);
  expect(trigger().textContent).toBe("Germany");
  rerender(<Select {...props} value={null} placeholder="None" />);
  expect(trigger().textContent).toBe("None");
});

describe("with a search field", () => {
  const search = () => screen.getByRole<HTMLInputElement>("combobox", { name: "Search", hidden: true });
  const type = (value: string) => fireEvent.change(search(), { target: { value } });
  const press = (...keys: string[]) => keys.map((key) => fireEvent.keyDown(search(), { key }));
  const listed = () => [...document.querySelectorAll("li")].map((option) => option.textContent);
  const active = () => document.getElementById(search().getAttribute("aria-activedescendant") ?? "")?.textContent;

  test("lists what contains the text, and Enter takes the first match without submitting the form", () => {
    const onValueChange = vi.fn();
    render(
      <form>
        <Select filter name="country" aria-label="Country" options={options} onValueChange={onValueChange} />
      </form>,
    );
    expect(listed()).toEqual(["Germany", "France", "Italy"]);
    type(" AN");
    expect(listed()).toEqual(["Germany", "France"]);
    type("it");
    expect(active()).toBe("Italy");
    expect(press("Enter")).toEqual([false]);
    expect(onValueChange.mock.calls).toEqual([["it"]]);
    expect(submitted()).toEqual(["it"]);
  });

  test("starts at the selected option, and the arrow keys skip disabled ones", () => {
    render(<Select filter aria-label="Country" options={options} defaultValue="it" />);
    expect(active()).toBe("Italy");
    press("ArrowDown");
    expect(active()).toBe("Germany");
    press("ArrowDown");
    expect(active()).toBe("Italy");
  });

  test("says that nothing fits, and Enter then changes nothing", () => {
    const onValueChange = vi.fn();
    render(
      <Select
        filter
        emptyMessage="Nichts gefunden"
        aria-label="Country"
        options={options}
        defaultValue="de"
        onValueChange={onValueChange}
      />,
    );
    type("x");
    expect(listed()).toEqual([]);
    expect(screen.getByText("Nichts gefunden")).toBeTruthy();
    expect(press("Enter")).toEqual([false]);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  test("with several options, the search stays after a choice", () => {
    render(<Select filter multiple aria-label="Country" options={options} defaultValue={["it"]} />);
    type("ger");
    press("Enter");
    expect(listed()).toEqual(["Germany"]);
    expect(trigger().textContent).toBe("Italy, Germany");
    press("Enter");
    expect(trigger().textContent).toBe("Italy");
  });
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Select options={options} className="bg-amber-200" />);
  expect(trigger().classList.contains("bg-amber-200")).toBe(true);
  expect(trigger().classList.contains("astra:bg-content")).toBe(true);

  rerender(
    <>
      <Select options={options} defaultValue="de" />
      <Select options={options} size="small" variant="filled" invalid />
      <Select options={options} size="large" fluid placeholder="None" />
      <Select options={options} filter />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
