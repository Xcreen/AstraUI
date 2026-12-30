import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Breadcrumb, BreadcrumbItem } from "./index.ts";

test("lists the levels and marks the current page", () => {
  render(
    <Breadcrumb>
      <BreadcrumbItem href="/">Home</BreadcrumbItem>
      <BreadcrumbItem href="/shoes">Shoes</BreadcrumbItem>
      <BreadcrumbItem>Sneakers</BreadcrumbItem>
    </Breadcrumb>,
  );

  expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeTruthy();
  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["Home", "Shoes", "Sneakers"]);
  expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["/", "/shoes"]);
  expect(screen.getByRole("link", { name: "Shoes" }).hasAttribute("aria-current")).toBe(false);
  expect(screen.getByText("Sneakers").getAttribute("aria-current")).toBe("page");
});

test("a level without a page of its own is not the current page", () => {
  render(<BreadcrumbItem aria-current={undefined}>Archive</BreadcrumbItem>);

  expect(screen.getByText("Archive").hasAttribute("aria-current")).toBe(false);
});

test("renders links with another component", () => {
  const RouterLink = (props: ComponentProps<"a">) => <a data-router {...props} />;
  render(
    <BreadcrumbItem as={RouterLink} href="/">
      Home
    </BreadcrumbItem>,
  );

  expect(screen.getByRole("link").hasAttribute("data-router")).toBe(true);
});

test("passes on native props, refs and className", () => {
  const nav = { current: null as HTMLElement | null };
  const link = { current: null as HTMLAnchorElement | null };
  render(
    <Breadcrumb ref={nav} aria-label="You are here" className="mt-1">
      <BreadcrumbItem ref={link} href="/" className="mt-2">
        Home
      </BreadcrumbItem>
    </Breadcrumb>,
  );

  expect(nav.current).toBe(screen.getByRole("navigation", { name: "You are here" }));
  expect(link.current).toBe(screen.getByRole("link"));
  expect(nav.current!.classList.contains("mt-1")).toBe(true);
  expect(link.current!.classList.contains("mt-2")).toBe(true);
});

test("every class of its own exists and is in the layer that className wins against", async () => {
  const { container } = render(
    <Breadcrumb>
      <BreadcrumbItem href="/">Home</BreadcrumbItem>
      <BreadcrumbItem>Shoes</BreadcrumbItem>
    </Breadcrumb>,
  );

  await expectOwnClasses([...container.querySelectorAll("*")]);
});
