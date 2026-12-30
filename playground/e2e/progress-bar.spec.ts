import { expect, test } from "@playwright/test";

test("a bar without a value moves, with reduced motion it only fades", async ({ page }) => {
  await page.goto("/progress-bar");
  const searching = page.getByRole("progressbar", { name: "Searching" });
  await expect(searching).toHaveCSS("animation-name", "astra-progress");
  await expect(page.getByRole("progressbar", { name: "Storage" })).toHaveCSS("animation-name", "none");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(searching).toHaveCSS("animation-name", "pulse");
});
