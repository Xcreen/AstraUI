import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Switch } from "./index.ts";

const input = () => screen.getByRole<HTMLInputElement>("switch");

test("keeps its own state and reports it, also for clicks on the label", () => {
  const onCheckedChange = vi.fn();
  const onChange = vi.fn();
  render(
    <Switch onCheckedChange={onCheckedChange} onChange={onChange}>
      Wi-Fi
    </Switch>,
  );

  expect(input().checked).toBe(false);
  fireEvent.click(screen.getByText("Wi-Fi"));
  expect(input().checked).toBe(true);
  fireEvent.click(input());
  expect(input().checked).toBe(false);
  expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
  expect(onChange).toHaveBeenCalledTimes(2);
});

test("leaves the state to the parent when controlled", () => {
  const onCheckedChange = vi.fn();
  const { rerender } = render(<Switch checked={false} onCheckedChange={onCheckedChange} />);

  fireEvent.click(input());
  expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(input().checked).toBe(false);
  rerender(<Switch checked onCheckedChange={onCheckedChange} />);
  expect(input().checked).toBe(true);
});

test("is named by its label, described by the description, and does not change when disabled", () => {
  render(
    <Switch disabled description="Uses more power">
      Wi-Fi
    </Switch>,
  );

  fireEvent.click(screen.getByText("Wi-Fi"));
  expect(screen.getByRole<HTMLInputElement>("switch", { name: "Wi-Fi", description: "Uses more power" }).checked).toBe(
    false,
  );
});

test("an error describes it and marks it as wrong", () => {
  render(<Switch description="Every night" error="Could not save" />);
  expect(screen.getByRole("switch", { description: "Every night Could not save" }).getAttribute("aria-invalid")).toBe("true");
});

test("keeps its description next to an aria-describedby from outside", () => {
  render(
    <>
      <Switch description="Uses more power" aria-describedby="tip" />
      <span id="tip">Also with Alt+W</span>
    </>,
  );
  expect(screen.getByRole("switch", { description: "Uses more power Also with Alt+W" })).toBe(input());
});

test("is part of forms and passes native props and the ref to the input", () => {
  const ref = { current: null as HTMLInputElement | null };
  render(
    <form data-testid="form">
      <Switch ref={ref} name="wifi" value="on" defaultChecked aria-label="Wi-Fi" />
    </form>,
  );

  expect(ref.current).toBe(input());
  expect(new FormData(screen.getByTestId<HTMLFormElement>("form")).get("wifi")).toBe("on");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Switch className="text-amber-950" />);
  const { classList } = container.firstElementChild!;
  expect(classList.contains("text-amber-950")).toBe(true);
  expect(classList.contains("astra:text-control")).toBe(true);

  rerender(
    <>
      <Switch description="Help" size="small">
        Label
      </Switch>
      <Switch error="Error" size="large" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
