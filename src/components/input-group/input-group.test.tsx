import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Button } from "../button/index.ts";
import { TextField } from "../text-field/index.ts";
import { InputGroup } from "./index.ts";

test("puts the parts around the input in reading order", () => {
  const { container } = render(<InputGroup aria-label="Domain" before="https://" after={<Button>Copy</Button>} />);

  const [before, input, after] = container.firstElementChild!.children;
  expect(before.textContent).toBe("https://");
  expect(input).toBe(screen.getByRole("textbox", { name: "Domain" }));
  expect(after.firstElementChild).toBe(screen.getByRole("button", { name: "Copy" }));
});

test("passes native props and the ref to the input, className and style to the outer element", async () => {
  const ref = { current: null as HTMLInputElement | null };
  const { container, rerender } = render(
    <InputGroup ref={ref} type="number" invalid aria-label="Price" after="€" className="w-80" style={{ margin: 1 }} />,
  );

  const input = screen.getByRole<HTMLInputElement>("spinbutton", { name: "Price" });
  expect(ref.current).toBe(input);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  const outer = container.firstElementChild as HTMLElement;
  expect(outer.classList.contains("w-80")).toBe(true);
  expect(outer.style.margin).toBe("1px");

  rerender(
    <>
      <InputGroup before="a" after="b" fluid />
      <InputGroup before="a" size="small" />
      <InputGroup after="b" size="large" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});

test("takes the place of the input in a TextField", () => {
  render(<TextField as={InputGroup} label="Price" after="€" description="Per month." />);
  expect(screen.getByRole("textbox", { name: "Price", description: "Per month." })).toBeTruthy();
});
