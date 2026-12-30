import { expect, test } from "@playwright/test";

test("a wide table scrolls inside its frame with the arrow keys and shows the focus ring", async ({ page }) => {
  await page.goto("/table");
  const region = page.getByRole("region", { name: "Scrolls sideways" });
  await page.getByRole("region", { name: "Large" }).focus();
  await page.keyboard.press("Tab");
  await expect(region).toBeFocused();
  await expect(region).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
