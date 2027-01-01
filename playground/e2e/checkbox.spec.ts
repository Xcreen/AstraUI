import { expect, type Locator, test } from "@playwright/test";

/** How many transitions of the check mark are running. */
const drawing = (checkbox: Locator) =>
  checkbox.locator("~ span").last().evaluate((mark) => mark.getAnimations().length);

test.beforeEach(async ({ page }) => {
  await page.goto("/checkbox");
  // So slow that it does not end on its own during a test.
  await page.addStyleTag({ content: ":root { --astra-checkmark-duration: 60s; }" });
});

test("the check mark is drawn when a checkbox gets checked, and gone at once when not", async ({ page }) => {
  const checkbox = page.getByRole("checkbox", { name: "Accept terms and conditions" }).first();
  const mark = checkbox.locator("~ span");
  await expect(mark).toHaveCSS("clip-path", "inset(0px 100% 0px 0px)");
  await checkbox.press("Space");
  expect(await drawing(checkbox)).toBe(1);
  await mark.evaluate((element) => element.getAnimations().forEach((item) => item.finish()));
  await expect(mark).toHaveCSS("clip-path", "inset(0px)");
  await checkbox.press("Space");
  expect(await drawing(checkbox)).toBe(0);
  await expect(mark).toHaveCSS("clip-path", "inset(0px 100% 0px 0px)");
});

test("the check mark is also drawn after the dash", async ({ page }) => {
  const all = page.getByRole("checkbox", { name: "All toppings" });
  await expect(all.locator("~ span")).toHaveCount(2);
  await all.press("Space");
  await expect(all.locator("~ span")).toHaveCount(1);
  expect(await drawing(all)).toBe(1);
});

test("with reduced motion, the check mark is there at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const checkbox = page.getByRole("checkbox", { name: "Accept terms and conditions" }).first();
  await checkbox.press("Space");
  expect(await drawing(checkbox)).toBe(0);
  await expect(checkbox.locator("~ span")).toHaveCSS("clip-path", "inset(0px)");
});
