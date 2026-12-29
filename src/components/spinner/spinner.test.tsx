import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Spinner } from "./index.ts";

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;

test("is a status with a text for screen readers", () => {
  const { rerender } = render(<Spinner />);
  expect(screen.getByRole("status").textContent).toBe("Loading");

  rerender(<Spinner label="Loading orders" />);
  expect(screen.getByRole("status").textContent).toBe("Loading orders");
});

test("passes native props and the ref to the span", () => {
  const ref = { current: null as HTMLSpanElement | null };
  render(<Spinner ref={ref} id="orders" aria-hidden />);
  expect(ref.current!.id).toBe("orders");
  expect(screen.queryByRole("status")).toBeNull();
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Spinner className="size-10" />);
  const { classList } = screen.getByRole("status");
  expect(classList.contains("size-10")).toBe(true);
  expect(classList.contains("astra:size-spinner")).toBe(true);

  rerender(
    <>
      {severities.map((severity) => (
        <Spinner key={severity ?? "primary"} severity={severity} />
      ))}
      <Spinner size="small" />
      <Spinner size="large" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
