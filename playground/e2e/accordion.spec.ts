import { expect, test } from "@playwright/test";

test("opening a section with the keyboard closes the other one", async ({ page }) => {
  await page.goto("/accordion");
  const shipping = page.getByText("Two to three working days.", { exact: true });
  await expect(shipping).toBeVisible();
  await page.locator("summary", { hasText: "Can I return an item?" }).press("Enter");
  await expect(page.getByText("Yes, within 30 days.", { exact: true })).toBeVisible();
  await expect(shipping).toBeHidden();
});
