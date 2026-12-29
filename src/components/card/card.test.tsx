import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Card } from "./index.ts";

test("shows title, content and actions in this order", () => {
  const { container } = render(
    <Card title="Plan" actions={<button>Upgrade</button>}>
      Free
    </Card>,
  );
  screen.getByRole("heading", { level: 2, name: "Plan" });
  screen.getByRole("button", { name: "Upgrade" });
  expect(container.textContent).toBe("PlanFreeUpgrade");
});

test("headingLevel changes the level of the title", () => {
  render(<Card title="Plan" headingLevel={4} />);
  screen.getByRole("heading", { level: 4, name: "Plan" });
});

test("has no empty elements for parts that are not set", () => {
  const { container } = render(<Card>Free</Card>);
  expect(container.firstElementChild!.children).toHaveLength(1);
});

test("passes native props and the ref to the div", () => {
  const ref = { current: null as HTMLDivElement | null };
  render(<Card ref={ref} role="region" aria-label="Plan" />);
  expect(screen.getByRole("region", { name: "Plan" })).toBe(ref.current);
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(<Card className="bg-amber-50" />);
  const { classList } = container.firstElementChild!;
  expect(classList.contains("bg-amber-50")).toBe(true);
  expect(classList.contains("astra:bg-content")).toBe(true);

  rerender(
    <Card title="Plan" actions="Upgrade">
      Free
    </Card>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
