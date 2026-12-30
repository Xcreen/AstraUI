import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Avatar } from "./index.ts";

const picture = () => document.querySelector("img");

test("shows the picture and falls back to the initials when it fails, with the same name", () => {
  const { rerender } = render(
    <Avatar src="/ada.jpg" alt="Ada Lovelace">
      AL
    </Avatar>,
  );
  expect(picture()!.getAttribute("src")).toBe("/ada.jpg");
  expect(screen.queryByText("AL")).toBeNull();

  fireEvent.error(picture()!);
  expect(picture()).toBeNull();
  expect(screen.getByRole("img", { name: "Ada Lovelace" }).textContent).toBe("AL");

  rerender(
    <Avatar src="/ada-2.jpg" alt="Ada Lovelace">
      AL
    </Avatar>,
  );
  expect(picture()!.getAttribute("src")).toBe("/ada-2.jpg");
});

test("shows a person without picture and initials", () => {
  render(<Avatar alt="Unknown" />);
  expect(screen.getByRole("img", { name: "Unknown" }).querySelector("svg")).toBeTruthy();
});

test("is hidden from screen readers with an empty alt", () => {
  render(<Avatar alt="">AL</Avatar>);
  expect(screen.getByText("AL").getAttribute("aria-hidden")).toBe("true");
  expect(screen.queryByRole("img")).toBeNull();
});

test("passes on native props and the ref", () => {
  const ref = { current: null as HTMLSpanElement | null };
  render(<Avatar ref={ref} alt="Ada" title="Ada Lovelace" />);
  expect(ref.current).toBe(screen.getByTitle("Ada Lovelace"));
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Avatar alt="Ada" className="bg-amber-200" />);
  const { classList } = screen.getByRole("img");
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-secondary")).toBe(true);

  rerender(
    <>
      <Avatar alt="Ada" src="/ada.jpg" />
      <Avatar alt="Ada" size="small" rounded />
      <Avatar alt="Ada" size="large" />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")].filter((element) => element.classList.length));
});
