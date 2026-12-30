import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import type { Severity } from "../../types/index.ts";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Badge } from "./index.ts";

const severities: (Severity | undefined)[] = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"];

test("shows every value, also 0, and stands alone without children", () => {
  const { container } = render(<Badge value={0} />);
  expect(container.children).toHaveLength(1);
  expect(container.firstElementChild!.textContent).toBe("0");
});

test("is attached to its children and keeps them as they are", () => {
  render(
    <Badge value="99+" data-testid="badge">
      <button aria-label="Messages" />
    </Badge>,
  );
  const badge = screen.getByTestId("badge");
  expect(badge.parentElement).toBe(screen.getByRole("button", { name: "Messages" }).parentElement);
  expect(badge.classList.contains("astra:absolute")).toBe(true);
});

test("a name replaces the value for screen readers", () => {
  render(
    <>
      <Badge value={3} aria-label="3 unread messages" />
      <Badge severity="success" aria-label="Online" />
    </>,
  );
  expect(screen.getByRole("img", { name: "3 unread messages" }).textContent).toBe("3");
  expect(screen.getByRole("img", { name: "Online" }).textContent).toBe("");
});

test("passes native props and the ref to the badge", () => {
  const ref = { current: null as HTMLSpanElement | null };
  render(
    <Badge ref={ref} role="status" value={3}>
      <button />
    </Badge>,
  );
  expect(ref.current).toBe(screen.getByRole("status"));
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Badge value={3} className="bg-amber-200" />);
  const { classList } = container.firstElementChild!;
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-primary")).toBe(true);

  rerender(
    <>
      {severities.map((severity) => (
        <Badge key={severity ?? "primary"} severity={severity} value={3}>
          <Badge severity={severity} />
        </Badge>
      ))}
      <Badge size="small" />
      <Badge size="large" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
