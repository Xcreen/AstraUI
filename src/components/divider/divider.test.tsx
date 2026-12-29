import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Divider } from "./index.ts";

test("is a separator with an orientation", () => {
  const { rerender } = render(<Divider />);
  expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("horizontal");

  rerender(<Divider orientation="vertical" />);
  expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
});

test("with a label it is no separator, which would hide the text from screen readers", () => {
  render(<Divider>or</Divider>);
  screen.getByText("or");
  expect(screen.queryByRole("separator")).toBeNull();
});

test("passes native props and the ref to the div", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(<Divider ref={ref} id="end" />);
  expect(screen.getByRole("separator")).toBe(ref.current);
  expect(ref.current!.id).toBe("end");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Divider className="border-amber-300" />);
  const { classList } = screen.getByRole("separator");
  expect(classList.contains("border-amber-300")).toBe(true);
  expect(classList.contains("astra:border-content-border")).toBe(true);

  rerender(
    <>
      <Divider>or</Divider>
      <Divider orientation="vertical" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
