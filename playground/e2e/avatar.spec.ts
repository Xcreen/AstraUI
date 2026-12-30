import { expect, test } from "@playwright/test";

test("shows the initials when the picture fails, also when that happens before hydration", async ({ page }) => {
  await page.goto("/avatar");
  await expect(page.getByRole("img", { name: "Alan Turing" })).toHaveText("AT");
  await expect(page.getByRole("img", { name: "Ada Lovelace", exact: true }).locator("img")).toBeVisible();
});
