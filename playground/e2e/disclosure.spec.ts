import { expect, test } from "@playwright/test";

test("keyboard opens and closes a section and shows the focus ring", async ({ page }) => {
  await page.goto("/disclosure");
  const title = page.locator("summary", { hasText: "How long does shipping take?" });
  const content = page.getByText("Two to three working days.", { exact: true });
  await expect(content).toBeHidden();

  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(title).toBeFocused();
  await expect(title).toHaveCSS("outline-style", "solid");
  await title.press("Enter");
  await expect(content).toBeVisible();
  await title.press("Space");
  await expect(content).toBeHidden();
});

test("a controlled section follows the parent and its own title", async ({ page }) => {
  await page.goto("/disclosure");
  const content = page.getByText("3 items, delivered on Friday.", { exact: true });
  await page.getByRole("button", { name: "Show details" }).click();
  await expect(content).toBeVisible();
  await page.locator("summary", { hasText: "Order details" }).click();
  await expect(content).toBeHidden();
  await expect(page.getByRole("button", { name: "Show details" })).toBeVisible();
});
