import { expect, test } from "@playwright/test";

test("chips can be removed with the keyboard, and every remove button is large enough to hit", async ({ page }) => {
  await page.goto("/chip");
  const buttons = page.getByRole("button", { name: /^Remove/ });
  await expect(buttons).toHaveCount(3);
  for (const button of await buttons.all()) {
    const { width, height } = (await button.boundingBox())!;
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  }

  await page.getByRole("button", { name: "Remove Vue" }).press("Enter");
  await expect(buttons).toHaveCount(2);
  await expect(page.getByText("2 libraries selected")).toBeFocused();
});
