import { expect, test } from "@playwright/test";

test("arrow keys choose an option and skip a disabled one", async ({ page }) => {
  await page.goto("/radio-group");
  const group = page.getByRole("radiogroup", { name: "Color" });
  const red = group.getByRole("radio", { name: "Red" });
  await group.getByRole("radio", { name: "Black" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(red).toBeFocused();
  await expect(red).toBeChecked();
  await expect(red).toHaveCSS("outline-style", "solid");
  await expect(group.getByRole("radio", { checked: true })).toHaveCount(1);
});

test("a controlled group follows the arrow keys", async ({ page }) => {
  await page.goto("/radio-group");
  await page.getByRole("radio", { name: "Standard" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio", { name: "Express" })).toBeChecked();
  await expect(page.getByText("Arrives tomorrow", { exact: true })).toBeVisible();
});

test("a required group blocks the form, and a reset clears it", async ({ page }) => {
  await page.goto("/radio-group");
  const group = page.getByRole("radiogroup", { name: "Shirt size", exact: true });
  const small = group.getByRole("radio", { name: "Small" });
  await page.getByRole("button", { name: "Send" }).click();
  await expect(small).toBeFocused();
  await page.keyboard.press("Space");
  await page.keyboard.press("Enter");
  await expect(page.locator("output")).toHaveText("Sent: s");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(small).not.toBeChecked();
});
