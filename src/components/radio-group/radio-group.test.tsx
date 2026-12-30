import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Radio } from "../radio/index.ts";
import { RadioGroup } from "./index.ts";

const options = ["free", "team", "company"].map((value) => (
  <Radio key={value} value={value}>
    {value}
  </Radio>
));

const radios = () => screen.getAllByRole<HTMLInputElement>("radio");
const checked = () =>
  radios()
    .filter((radio) => radio.checked)
    .map((radio) => radio.value);
const click = (name: string) => fireEvent.click(screen.getByRole("radio", { name }));

test("is a named and described radiogroup that passes on native props and the ref", () => {
  const ref = { current: null as HTMLFieldSetElement | null };
  render(
    <RadioGroup ref={ref} legend="Plan" description="Cancel anytime." error="Choose one." required id="plan">
      {options}
    </RadioGroup>,
  );

  const group = screen.getByRole("radiogroup", { name: "Plan", description: "Cancel anytime. Choose one." });
  expect(ref.current).toBe(group);
  expect(group.id).toBe("plan");
  expect(group.getAttribute("aria-required")).toBe("true");
  expect(group.getAttribute("aria-invalid")).toBe("true");
});

test("has one chosen option, also next to another group without a name", () => {
  const onValueChange = vi.fn();
  render(
    <>
      <RadioGroup defaultValue="free" onValueChange={onValueChange}>
        {options}
      </RadioGroup>
      <RadioGroup defaultValue="yes">
        <Radio value="yes">Yes</Radio>
      </RadioGroup>
    </>,
  );

  expect(checked()).toEqual(["free", "yes"]);
  click("team");
  expect(checked()).toEqual(["team", "yes"]);
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("team");
});

test("leaves the state to the parent when controlled, also with null", () => {
  const onValueChange = vi.fn();
  const group = (value: string | null) => (
    <RadioGroup value={value} onValueChange={onValueChange}>
      {options}
    </RadioGroup>
  );
  const { rerender } = render(group(null));

  click("team");
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("team");
  expect(checked()).toEqual([]);
  rerender(group("team"));
  expect(checked()).toEqual(["team"]);
  rerender(group(null));
  expect(checked()).toEqual([]);
});

test("is required, sent and reset with its form", () => {
  const form = (defaultValue?: string) => (
    <form data-testid="form" key={defaultValue}>
      <RadioGroup name="plan" required defaultValue={defaultValue}>
        {options}
      </RadioGroup>
    </form>
  );
  const { rerender } = render(form());
  const element = () => screen.getByTestId<HTMLFormElement>("form");
  const sent = () => new FormData(element()).getAll("plan");

  expect(element().checkValidity()).toBe(false);
  click("team");
  expect(element().checkValidity()).toBe(true);

  rerender(form("free"));
  click("team");
  expect(sent()).toEqual(["team"]);
  act(() => element().reset());
  expect(sent()).toEqual(["free"]);
});

test("a radio passes native props and the ref to the input, and is described by its description", () => {
  const ref = { current: null as HTMLInputElement | null };
  const onChange = vi.fn();
  render(
    <RadioGroup>
      <Radio ref={ref} value="team" description="Up to ten people" aria-describedby="tip" onChange={onChange} id="team">
        Team
      </Radio>
      <span id="tip">Most popular</span>
    </RadioGroup>,
  );

  const radio = screen.getByRole("radio", { name: "Team", description: "Up to ten people Most popular" });
  expect(ref.current).toBe(radio);
  expect(radio.id).toBe("team");
  fireEvent.click(radio);
  expect(onChange).toHaveBeenCalledOnce();
});

test("className is added, and all own classes are in the layer that it wins against", async () => {
  const { container, rerender } = render(
    <RadioGroup className="gap-1" size="small">
      <Radio value="a" className="text-amber-950" />
      <Radio value="b" size="large" />
    </RadioGroup>,
  );
  const [a, b] = radios().map((radio) => radio.closest("div")!.classList);
  expect(screen.getByRole("radiogroup").classList.contains("gap-1")).toBe(true);
  expect(a.contains("text-amber-950")).toBe(true);
  expect(a.contains("astra:text-control-sm")).toBe(true);
  expect(b.contains("astra:text-control-lg")).toBe(true);

  rerender(
    <>
      <RadioGroup legend="Valid">
        <Radio value="a" description="Help">
          A
        </Radio>
      </RadioGroup>
      <RadioGroup legend="Invalid" error="Wrong">
        <Radio value="a" />
      </RadioGroup>
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
