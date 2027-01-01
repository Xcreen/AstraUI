import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Alert } from "./index.ts";

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

test.each(severities)("severity %s has the role that fits its urgency", (severity) => {
  render(<Alert severity={severity}>Text</Alert>);
  const role = severity === "warn" || severity === "danger" ? "alert" : "status";
  expect(screen.getByRole(role).textContent).toBe("Text");
});

test("passes native props, a role of your own and the ref to the div", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(
    <Alert ref={ref} severity="danger" role="note" id="hint">
      Text
    </Alert>,
  );
  expect(screen.getByRole("note")).toBe(ref.current);
  expect(ref.current!.id).toBe("hint");
});

test("shows its own icon, yours or none", () => {
  const { container, rerender } = render(<Alert>Text</Alert>);
  expect(container.querySelectorAll("[aria-hidden] > svg")).toHaveLength(1);

  rerender(<Alert icon={<svg data-testid="mine" />}>Text</Alert>);
  expect(container.querySelectorAll("svg")).toHaveLength(1);
  screen.getByTestId("mine");

  rerender(<Alert icon={null}>Text</Alert>);
  expect(container.querySelector("svg")).toBeNull();
});

test("has a close button only with closable, which hides the alert and does not submit forms", () => {
  const onClose = vi.fn();
  const onSubmit = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  const { rerender } = render(<Alert>Text</Alert>);
  expect(screen.queryByRole("button")).toBeNull();

  rerender(
    <form onSubmit={onSubmit}>
      <Alert closable onClose={onClose}>
        Text
      </Alert>
      <Alert closable closeLabel="Schließen" severity="danger" />
    </form>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByText("Text")).toBeNull();
  expect(onClose).toHaveBeenCalledExactlyOnceWith();
  expect(onSubmit).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("button", { name: "Schließen" }));
  expect(screen.queryByRole("alert")).toBeNull();
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Alert className="text-amber-950">Text</Alert>);
  const { classList } = screen.getByRole("status");
  expect(classList.contains("text-amber-950")).toBe(true);
  expect(classList.contains("astra:text-primary-text")).toBe(true);

  rerender(
    <>
      {severities.map((severity) => (
        <Alert key={severity ?? "primary"} severity={severity} closable />
      ))}
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("[class]")]);
});
