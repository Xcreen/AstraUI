import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Skeleton } from "./index.ts";

test("is hidden from screen readers and passes on native props and the ref", () => {
  const ref = { current: null as HTMLSpanElement | null };
  render(<Skeleton ref={ref} id="title" />);
  expect(ref.current!.getAttribute("aria-hidden")).toBe("true");
  expect(ref.current!.id).toBe("title");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Skeleton className="h-32" />);
  const { classList } = container.firstElementChild!;
  expect(classList.contains("h-32")).toBe(true);
  expect(classList.contains("astra:h-[1lh]")).toBe(true);

  rerender(
    <>
      <Skeleton />
      <Skeleton rounded />
    </>,
  );
  await expectOwnClasses([...container.children]);
});
