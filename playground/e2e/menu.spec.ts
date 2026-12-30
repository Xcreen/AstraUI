import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/menu"));

test("works with the keyboard alone, and Escape returns the focus", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Actions" });
  const menu = page.getByRole("menu", { name: "Actions" });
  await trigger.press("Enter");
  await expect(menu.getByRole("menuitem", { name: "Mark as done" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  const last = menu.getByRole("menuitem", { name: "Delete" });
  await expect(last).toBeFocused();
  await expect(last).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("Tab closes it and goes on behind the button", async ({ page }) => {
  await page.getByRole("button", { name: "Actions" }).press("Enter");
  await expect(page.getByRole("menuitem", { name: "Mark as done" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Go to" })).toBeFocused();
});

test("an item runs its action, a link item navigates", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "File" });
  await trigger.click();
  await page.getByRole("menuitem", { name: "Copy" }).click();
  await expect(page.getByText("Last action: copied")).toBeVisible();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await page.getByRole("button", { name: "Go to" }).press("Enter");
  await expect(page.getByRole("menuitem", { name: "Popover" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/popover$/);
});

test("works in a dialog that an item opened, and the focus finds its way back", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "File" });
  await trigger.click();
  await page.getByRole("menuitem", { name: "Rename…" }).click();
  const dialog = page.getByRole("dialog", { name: "Rename" });
  await dialog.getByRole("button", { name: "More" }).click();
  await expect(dialog.getByRole("menuitem", { name: "Add a number" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog.getByRole("menu")).toHaveCount(0);
  await expect(dialog.getByRole("button", { name: "More" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
