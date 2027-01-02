import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Pagination } from "./index.ts";
import { visiblePages } from "./visible-pages.ts";

// jsdom has no popovers. Opening the select is tested in playground/e2e.
HTMLElement.prototype.hidePopover = vi.fn();

const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });

test.each([
  [1, 0, []],
  [1, 1, [1]],
  [4, 7, [1, 2, 3, 4, 5, 6, 7]],
  [1, 8, [1, 2, 3, 4, 5, null, 8]],
  [4, 8, [1, 2, 3, 4, 5, null, 8]],
  [5, 8, [1, null, 4, 5, 6, 7, 8]],
  [10, 20, [1, null, 9, 10, 11, null, 20]],
  [17, 20, [1, null, 16, 17, 18, 19, 20]],
  [20, 20, [1, null, 16, 17, 18, 19, 20]],
])("page %i of %i shows %j", (page, pageCount, expected) => {
  expect(visiblePages(page, pageCount)).toEqual(expected);
});

test("reports the chosen page and marks the current one", () => {
  const onPageChange = vi.fn();
  render(<Pagination page={5} pageCount={20} onPageChange={onPageChange} />);

  expect(screen.getByRole("navigation", { name: "Pagination" })).toBeTruthy();
  expect(button("5").getAttribute("aria-current")).toBe("page");
  expect(button("5").classList.contains("astra:bg-highlight")).toBe(true);
  expect(button("6").hasAttribute("aria-current")).toBe(false);
  for (const name of ["Previous page", "5", "6", "20", "Next page"]) fireEvent.click(button(name));
  expect(onPageChange.mock.calls).toEqual([[4], [6], [20], [6]]);
});

test("the arrows stop at both ends, but keep the focus", () => {
  const onPageChange = vi.fn();
  const pagination = (page: number) => <Pagination page={page} pageCount={2} onPageChange={onPageChange} />;
  const { rerender } = render(pagination(1));

  fireEvent.click(button("Previous page"));
  expect(onPageChange).not.toHaveBeenCalled();

  const next = button("Next page");
  next.focus();
  rerender(pagination(2));
  fireEvent.click(next);
  expect(onPageChange).not.toHaveBeenCalled();
  expect(next.getAttribute("aria-disabled")).toBe("true");
  expect(document.activeElement).toBe(next);
});

test("renders links for pages from the server", () => {
  const RouterLink = (props: ComponentProps<"a">) => <a data-router {...props} />;
  render(<Pagination page={1} pageCount={3} getHref={(page) => `/orders?page=${page}`} as={RouterLink} />);

  const links = screen.getAllByRole("link");
  expect(links.map((link) => link.getAttribute("href")?.slice(-1))).toEqual(["1", "1", "2", "3", "2"]);
  expect(links.every((link) => link.hasAttribute("data-router"))).toBe(true);
  expect(links[0].getAttribute("aria-disabled")).toBe("true");
  expect(links[1].getAttribute("aria-current")).toBe("page");
  expect(links[1].classList.contains("astra:bg-highlight")).toBe(true);
});

test("the select variant offers every page between the arrows", () => {
  const onPageChange = vi.fn();
  const pagination = (page: number, pageCount: number) => (
    <Pagination variant="select" page={page} pageCount={pageCount} onPageChange={onPageChange} selectLabel="Seite" />
  );
  const { rerender } = render(pagination(5, 20));

  const select = screen.getByRole<HTMLButtonElement>("combobox", { name: "Seite" });
  const option = (name: string) => screen.getByRole("option", { name, hidden: true });
  expect(select.textContent).toBe("5");
  expect(document.querySelectorAll("[role=option]")).toHaveLength(20);
  expect(option("5").getAttribute("aria-selected")).toBe("true");

  fireEvent.click(button("Previous page"));
  fireEvent.click(option("5"));
  fireEvent.click(option("12"));
  fireEvent.click(button("Next page"));
  expect(onPageChange.mock.calls).toEqual([[4], [12], [6]]);

  rerender(pagination(1, 1));
  expect(select.disabled).toBe(true);
});

test("needs either a handler or addresses", () => {
  // @ts-expect-error without either, the pages would do nothing
  void (<Pagination page={1} pageCount={3} />);
  // @ts-expect-error only links can be rendered by another component
  void (<Pagination page={1} pageCount={3} onPageChange={() => {}} as="a" />);
  // @ts-expect-error a select cannot contain links
  void (<Pagination variant="select" page={1} pageCount={3} getHref={(page) => `?page=${page}`} />);
});

test("passes on labels, native props, the ref and className", () => {
  const ref = { current: null as HTMLElement | null };
  render(
    <Pagination
      ref={ref}
      page={1}
      pageCount={3}
      onPageChange={() => {}}
      aria-label="Seiten"
      previousLabel="Zurück"
      nextLabel="Weiter"
      className="mt-4"
    />,
  );

  expect(ref.current).toBe(screen.getByRole("navigation", { name: "Seiten" }));
  expect(ref.current!.className).toBe("mt-4");
  expect(button("Zurück")).toBeTruthy();
  expect(button("Weiter")).toBeTruthy();
});

test("every class of its own exists and is in the layer that className wins against", async () => {
  const { container } = render(<Pagination page={9} pageCount={20} onPageChange={() => {}} />);

  await expectOwnClasses([...container.querySelectorAll("*")]);
});
