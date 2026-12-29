import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Button } from "../button/index.ts";
import { ButtonGroup } from "./index.ts";

test("is a named group that passes on native props and the ref", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(
    <ButtonGroup ref={ref} aria-label="Document" id="document">
      <Button>Save</Button>
    </ButtonGroup>,
  );

  const group = screen.getByRole("group", { name: "Document" });
  expect(group.id).toBe("document");
  expect(ref.current).toBe(group);
});

test("hands its look to the buttons", () => {
  render(
    <>
      <ButtonGroup variant="outlined" severity="danger" size="small" raised rounded>
        <Button>In the group</Button>
      </ButtonGroup>
      <Button variant="outlined" severity="danger" size="small" raised rounded>
        On its own
      </Button>
    </>,
  );

  expect(screen.getByText("In the group").className).toBe(screen.getByText("On its own").className);
});

test("a button's own props win", () => {
  render(
    <ButtonGroup severity="danger" raised disabled>
      <Button>Group</Button>
      <Button severity="success" raised={false} disabled={false}>
        Own
      </Button>
    </ButtonGroup>,
  );

  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Group" }).disabled).toBe(true);
  const own = screen.getByRole<HTMLButtonElement>("button", { name: "Own" });
  expect(own.disabled).toBe(false);
  expect(own.classList.contains("astra:bg-success")).toBe(true);
  expect(own.classList.contains("astra:shadow-raised")).toBe(false);
});

test("does not disable links", () => {
  render(
    <ButtonGroup disabled>
      <Button as="a" href="/docs">
        Docs
      </Button>
    </ButtonGroup>,
  );

  expect(screen.getByRole("link").hasAttribute("disabled")).toBe(false);
});

test("disables custom button wrappers, respects overrides and leaves custom links alone", () => {
  const WrappedButton = (props: ComponentProps<"button">) => <button {...props} />;
  const WrappedLink = (props: ComponentProps<"a">) => <a {...props} />;
  render(
    <ButtonGroup disabled>
      <Button as={WrappedButton}>Save</Button>
      <Button as={WrappedButton} disabled={false}>
        Cancel
      </Button>
      <Button as={WrappedLink} href="/docs">
        Docs
      </Button>
    </ButtonGroup>,
  );

  const save = screen.getByRole<HTMLButtonElement>("button", { name: "Save" });
  expect(save.disabled).toBe(true);
  expect(save.type).toBe("button");
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Cancel" }).disabled).toBe(false);
  const link = screen.getByRole("link");
  expect(link.hasAttribute("disabled")).toBe(false);
  expect(link.hasAttribute("type")).toBe(false);
});

test("leaves empty and other children alone", () => {
  render(
    <ButtonGroup size="small" severity="danger">
      {null}
      {false}
      <span data-testid="other">Other</span>
    </ButtonGroup>,
  );

  expect(screen.getByRole("group").childNodes).toHaveLength(1);
  expect(screen.getByTestId("other").getAttributeNames()).toEqual(["data-testid"]);
});

test("adds className to its own classes", () => {
  render(<ButtonGroup className="gap-2" />);

  const { classList } = screen.getByRole("group");
  expect(classList.contains("gap-2")).toBe(true);
  expect(classList.contains("astra:inline-flex")).toBe(true);
});

test("every class of its own exists and is in the layer that className wins against", async () => {
  for (const orientation of [undefined, "vertical"] as const)
    for (const fluid of [true, false]) render(<ButtonGroup orientation={orientation} fluid={fluid} />);

  await expectOwnClasses(screen.getAllByRole("group"));
});
