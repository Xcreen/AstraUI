import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { ComboBox } from "../combo-box/index.ts";
import { Select } from "../select/index.ts";
import { TextField } from "./index.ts";

test("connects label, help text and error with the input", () => {
  render(<TextField label="Email" description="Only for receipts." error="Enter a complete email address." />);

  const input = screen.getByRole("textbox", {
    name: "Email",
    description: "Only for receipts. Enter a complete email address.",
  });
  expect(input.getAttribute("aria-invalid")).toBe("true");
});

test("keeps ids and descriptions of its own when several fields are on the page", () => {
  render(
    <>
      <span id="note">Applies to both.</span>
      <TextField id="first" label="First" description="One" aria-describedby="note" />
      <TextField label="Second" description="Two" aria-describedby="note" />
    </>,
  );

  expect(screen.getByRole("textbox", { name: "First", description: "One Applies to both." }).id).toBe("first");
  expect(screen.getByRole("textbox", { name: "Second", description: "Two Applies to both." })).toBeTruthy();
});

test("has no leftovers of missing parts", () => {
  const { container } = render(<TextField aria-label="Search" />);

  const input = screen.getByRole("textbox", { name: "Search" });
  expect(container.firstElementChild!.children).toHaveLength(1);
  expect(input.hasAttribute("aria-describedby")).toBe(false);
  expect(input.hasAttribute("aria-invalid")).toBe(false);
});

test("has one text size in all parts", async () => {
  const { container } = render(<TextField size="small" label="City" description="Help" error="Error" />);
  const parts = [...container.firstElementChild!.children];
  expect(parts).toHaveLength(4);
  for (const { classList } of parts) expect(classList.contains("astra:text-control-sm")).toBe(true);
  await expectOwnClasses(parts);
});

test("can be invalid without a message, and valid with one", () => {
  render(
    <>
      <TextField label="Password" invalid />
      <TextField label="Repeat" invalid={false} error="The server did not answer." />
    </>,
  );

  expect(screen.getByRole("textbox", { name: "Password" }).getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByRole("textbox", { name: "Repeat" }).getAttribute("aria-invalid")).toBe("false");
});

test("passes native props and the ref to the input, className and style to the outer element", async () => {
  const ref = { current: null as HTMLInputElement | null };
  const { container, rerender } = render(
    <TextField ref={ref} label="Email" type="email" required className="w-80" style={{ margin: 1 }} />,
  );

  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Email" });
  expect(ref.current).toBe(input);
  expect(input.type).toBe("email");
  expect(input.required).toBe(true);
  const outer = container.firstElementChild as HTMLElement;
  expect(outer.classList.contains("w-80")).toBe(true);
  expect(outer.style.margin).toBe("1px");

  rerender(<TextField fluid label="Email" description="Help" error="Wrong" />);
  await expectOwnClasses([...container.querySelectorAll("*")]);
});

test("takes Select and ComboBox as its input", () => {
  const options = [{ value: "de", label: "Germany" }];
  render(
    <>
      <TextField as={Select} label="Country" description="For the invoice." error="Missing." options={options} />
      <TextField
        as={Select}
        label="Countries"
        multiple
        options={options}
        onValueChange={(value) => value.join()}
      />
      <TextField as={ComboBox} label="Origin" description="Of the goods." options={options} />
    </>,
  );

  const country = screen.getByRole("combobox", { name: "Country", description: "For the invoice. Missing." });
  expect(country.getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByRole("combobox", { name: "Origin", description: "Of the goods." })).toBeTruthy();
});
