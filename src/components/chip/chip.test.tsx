import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import type { Severity, Size } from "../../types/index.ts";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Chip } from "./index.ts";

const severities: (Severity | undefined)[] = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"];
const sizes: (Size | undefined)[] = [undefined, "small", "large"];

test("has a remove button only with onRemove", () => {
  render(<Chip>React</Chip>);
  expect(screen.getByText("React")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});

test("the remove button says what it removes, calls onRemove and does not submit forms", () => {
  const onRemove = vi.fn();
  const onSubmit = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Chip onRemove={onRemove}>React</Chip>
      <Chip onRemove={onRemove} removeLabel="Entfernen:">
        Vue
      </Chip>
    </form>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Remove React" }));
  expect(onRemove).toHaveBeenCalledExactlyOnceWith();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Entfernen: Vue" })).toBeTruthy();
});

test("passes on native props and the ref", () => {
  const ref = { current: null as HTMLSpanElement | null };
  render(
    <Chip ref={ref} title="Library">
      React
    </Chip>,
  );
  expect(ref.current).toBe(screen.getByTitle("Library"));
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Chip className="bg-amber-200">React</Chip>);
  const { classList } = container.firstElementChild!;
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-primary")).toBe(true);

  rerender(
    <>
      {severities.map((severity) => (
        <Chip key={severity ?? "primary"} severity={severity}>
          <Chip severity={severity} variant="outlined" rounded />
        </Chip>
      ))}
      {sizes.map((size) => (
        <Chip key={size ?? "normal"} size={size} onRemove={() => {}} />
      ))}
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
