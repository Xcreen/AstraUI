import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/tooltip"));

test("shows centered above its trigger on hover, and the pointer can move onto it", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Like" });
  const tooltip = page.locator("#like-tip");
  await trigger.hover();
  await expect(tooltip).toBeVisible();
  const [below, above] = [(await trigger.boundingBox())!, (await tooltip.boundingBox())!];
  expect(above.y + above.height).toBeLessThanOrEqual(below.y);

  await tooltip.hover();
  await page.waitForTimeout(400);
  await expect(tooltip).toBeVisible();
  await page.getByRole("heading", { level: 1 }).hover();
  await expect(tooltip).toBeHidden();
});

test("shows on keyboard focus until Escape or until the focus moves on", async ({ page }) => {
  await page.getByRole("button", { name: "Toggle dark mode" }).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Like" })).toHaveAccessibleDescription("Adds the page to your favorites");
  await expect(page.locator("#like-tip")).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.locator("#like-tip")).toBeHidden();
  await expect(page.locator("#bottom-tip")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#bottom-tip")).toBeHidden();
  await expect(page.getByRole("button", { name: "Bottom" })).toBeFocused();
});

test("is centered with enough space and stays in the window without it", async ({ page }) => {
  await page.getByRole("button", { name: "Bottom" }).hover();
  await expect(page.locator("#bottom-tip")).toBeVisible();
  const middle = ({ x, width }: { x: number; width: number }) => x + width / 2;
  const trigger = (await page.getByRole("button", { name: "Bottom" }).boundingBox())!;
  expect(middle((await page.locator("#bottom-tip").boundingBox())!)).toBeCloseTo(middle(trigger), 0);

  await page.setViewportSize({ width: 500, height: 700 });
  await page.getByRole("button", { name: "Edge" }).hover();
  await expect(page.locator("#edge-tip")).toBeInViewport({ ratio: 1 });
});

test("in a modal dialog, Escape hides the tooltip first", async ({ page }) => {
  await page.getByRole("button", { name: "Publish" }).click();
  const dialog = page.getByRole("dialog", { name: "Publish" });
  await dialog.getByRole("button", { name: "Publish now" }).hover();
  await expect(page.locator("#publish-tip")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#publish-tip")).toBeHidden();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

for (const how of ["keyboard", "mouse"]) {
  test(`comes back without an error when a menu of the same button closes, opened by ${how}`, async ({ page }) => {
    const errors: Error[] = [];
    page.on("pageerror", (error) => errors.push(error));
    const more = page.getByRole("button", { name: "More" });
    await (how === "keyboard" ? more.press("Enter") : more.click());
    await expect(page.getByRole("menuitem", { name: "Rename" })).toBeFocused();
    await expect(page.locator("#more-tip")).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(more).toBeFocused();
    await expect(page.locator("#more-tip")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
