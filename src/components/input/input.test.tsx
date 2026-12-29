import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Input } from "./index.ts";

test("passes native props and the ref to the input", () => {
  const ref = { current: null as HTMLInputElement | null };
  const onChange = vi.fn();
  render(<Input ref={ref} type="email" name="email" required aria-label="Email" onChange={onChange} />);

  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Email" });
  expect(ref.current).toBe(input);
  expect(input.type).toBe("email");
  expect(input.name).toBe("email");
  expect(input.required).toBe(true);

  fireEvent.change(input, { target: { value: "ada@example.com" } });
  expect(input.value).toBe("ada@example.com");
  expect(onChange).toHaveBeenCalledOnce();
});

test("tells screen readers that it is invalid", () => {
  const { rerender } = render(<Input invalid />);
  expect(screen.getByRole("textbox").getAttribute("aria-invalid")).toBe("true");

  rerender(<Input />);
  expect(screen.getByRole("textbox").hasAttribute("aria-invalid")).toBe(false);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Input className="bg-amber-200" />);
  const { classList } = screen.getByRole("textbox");
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-content")).toBe(true);

  rerender(
    <>
      <Input />
      <Input variant="filled" size="small" invalid />
      <Input size="large" fluid />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
