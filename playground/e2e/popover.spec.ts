import { expect, type Locator, test } from "@playwright/test";

const box = async (locator: Locator) => (await locator.boundingBox())!;

test("opens at its trigger, and Escape returns the focus", async ({ page }) => {
  await page.goto("/popover");
  const trigger = page.getByRole("button", { name: "Filter", exact: true });
  const popover = page.getByRole("group", { name: "Filter" });
  await expect(popover).toBeHidden();

  await trigger.press("Enter");
  await expect(popover).toBeVisible();
  const [above, below] = [await box(trigger), await box(popover)];
  expect(below.y).toBeGreaterThanOrEqual(above.y + above.height);
  expect(below.x).toBeCloseTo(above.x, 0);

  await page.keyboard.press("Tab");
  await expect(popover.getByRole("checkbox", { name: "Only open tickets" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("a click outside closes it", async ({ page }) => {
  await page.goto("/popover");
  await page.getByRole("button", { name: "Filter", exact: true }).click();
  await expect(page.getByRole("group", { name: "Filter" })).toBeVisible();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(page.getByRole("group", { name: "Filter" })).toBeHidden();
});

test("placement decides the side", async ({ page }) => {
  await page.goto("/popover");
  const open = async (name: string, text: string) => {
    const trigger = page.getByRole("button", { name, exact: true });
    await trigger.click();
    return [await box(trigger), await box(page.getByRole("group").getByText(text).or(page.getByText(text)).first())];
  };
  const [top, above] = await open("Top", "Above the button");
  expect(above.y + above.height).toBeLessThanOrEqual(top.y);
  const [right, after] = await open("Right", "Right of the button");
  expect(after.x).toBeGreaterThanOrEqual(right.x + right.width);
  const [left, before] = await open("Left", "Left of the button");
  expect(before.x + before.width).toBeLessThanOrEqual(left.x);
});

test("stays in the window at the right and at the bottom edge", async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 600 });
  await page.goto("/popover");
  const trigger = page.getByRole("button", { name: "Opens to the left" });
  // At the bottom of the window.
  await trigger.evaluate((element) => element.scrollIntoView({ block: "end" }));
  await trigger.press("Enter");
  const popover = page.locator("#edge");
  await expect(popover).toBeInViewport({ ratio: 1 });
  const [below, above] = [await box(trigger), await box(popover)];
  expect(above.y + above.height).toBeLessThanOrEqual(below.y);
  expect(above.x + above.width).toBeCloseTo(below.x + below.width, 0);
});

test("Escape closes nested popovers one by one", async ({ page }) => {
  await page.goto("/popover");
  const outer = page.getByRole("button", { name: "Account" });
  await outer.click();
  const inner = page.getByRole("button", { name: "Rules" });
  await inner.click();
  await expect(page.locator("#nickname-rules")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.locator("#nickname-rules")).toBeHidden();
  await expect(page.locator("#account")).toBeVisible();
  await expect(inner).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#account")).toBeHidden();
  await expect(outer).toBeFocused();
});

test("in a modal dialog, Escape closes the popover first", async ({ page }) => {
  await page.goto("/popover");
  await page.getByRole("button", { name: "Open dialog" }).click();
  const dialog = page.getByRole("dialog", { name: "Share" });
  await dialog.getByRole("button", { name: "Help" }).click();
  const popover = dialog.getByRole("group", { name: "Help" });
  await expect(popover).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
