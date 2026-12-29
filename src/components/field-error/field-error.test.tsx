import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Input } from "../input/index.ts";
import { FieldError } from "./index.ts";

test("describes the input and passes native props and the ref on", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(
    <>
      <Input invalid aria-label="Email" aria-describedby="email-error" />
      <FieldError ref={ref} id="email-error" role="alert">
        Enter a complete email address.
      </FieldError>
    </>,
  );

  expect(screen.getByRole("textbox", { description: "Enter a complete email address." })).toBeTruthy();
  expect(ref.current).toBe(screen.getByRole("alert"));
});

test("renders nothing without a message", () => {
  const { container } = render(
    <>
      <FieldError />
      <FieldError>{undefined}</FieldError>
      <FieldError>{false}</FieldError>
      <FieldError>{""}</FieldError>
    </>,
  );
  expect(container.childNodes).toHaveLength(0);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { rerender } = render(<FieldError className="text-amber-950">Wrong</FieldError>);
  const { classList } = screen.getByText("Wrong");
  expect(classList.contains("text-amber-950")).toBe(true);
  expect(classList.contains("astra:text-control")).toBe(true);

  rerender(<FieldError>Wrong</FieldError>);
  await expectOwnClasses([screen.getByText("Wrong")]);
});
