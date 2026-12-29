import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { TextField } from "../text-field/index.ts";
import { Fieldset } from "./index.ts";

test("is a group with name, help text and error", () => {
  render(
    <>
      <span id="note">Two fields.</span>
      <Fieldset legend="Address" description="For the invoice." error="Not found." aria-describedby="note">
        <TextField label="Street" />
      </Fieldset>
    </>,
  );

  expect(
    screen.getByRole("group", { name: "Address", description: "For the invoice. Not found. Two fields." }),
  ).toBeTruthy();
});

test("has no leftovers of missing parts", () => {
  render(<Fieldset aria-label="Address" />);

  const group = screen.getByRole("group", { name: "Address" });
  expect(group.childNodes).toHaveLength(0);
  expect(group.hasAttribute("aria-describedby")).toBe(false);
});

test("disables all its fields and passes native props and the ref on", () => {
  const ref = { current: null as HTMLFieldSetElement | null };
  render(
    <Fieldset ref={ref} disabled legend="Address" id="address">
      <TextField label="Street" />
    </Fieldset>,
  );

  expect(ref.current).toBe(screen.getByRole("group", { name: "Address" }));
  expect(ref.current!.id).toBe("address");
  expect(screen.getByRole("textbox").matches(":disabled")).toBe(true);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Fieldset className="gap-8" />);
  const { classList } = screen.getByRole("group");
  expect(classList.contains("gap-8")).toBe(true);
  expect(classList.contains("astra:gap-fieldset-gap")).toBe(true);

  rerender(
    <>
      <Fieldset legend="Valid" description="Help" />
      <Fieldset legend="Invalid" error="Wrong" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
