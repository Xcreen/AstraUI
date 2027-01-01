import { expect, test } from "@playwright/test";

for (const route of [
  "/button-group",
  "/toggle-button",
  "/toggle-button-group",
  "/input",
  "/label",
  "/spinner",
  "/alert",
  "/divider",
  "/card",
  "/popover",
  "/list-box",
  "/select",
  "/combo-box",
  "/menu",
  "/tooltip",
  "/disclosure",
  "/accordion",
  "/tabs",
  "/toolbar",
  "/breadcrumb",
  "/pagination",
  "/table",
  "/avatar",
  "/badge",
  "/chip",
  "/skeleton",
  "/progress-bar",
  "/dialog",
  "/drawer",
  "/toast",
  "/description",
  "/field-error",
  "/field",
  "/text-area",
  "/input-group",
  "/fieldset",
  "/checkbox-group",
  "/radio-group",
  "/switch",
  "/form",
  "/dashboard",
]) {
  test(`${route} fits narrow screens without horizontal scrolling`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 800 });
      const scrollWidth = await page.evaluate(async () => {
        await document.fonts.ready;
        return document.documentElement.scrollWidth;
      });
      expect(scrollWidth).toBeLessThanOrEqual(width);
      await expect(page.getByRole("button", { name: "Toggle dark mode" })).toBeInViewport({ ratio: 1 });
    }
  });
}
