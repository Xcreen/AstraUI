import { expect, test } from "@playwright/test";

test("keyboard selects tabs, skips disabled ones and goes on to the panel", async ({ page }) => {
  await page.goto("/tabs");
  const tabs = page.getByRole("tablist", { name: "Project" });
  const overview = tabs.getByRole("tab", { name: "Overview" });
  const members = tabs.getByRole("tab", { name: "Members" });

  await overview.press("ArrowRight");
  await expect(members).toBeFocused();
  await expect(members).toHaveCSS("outline-style", "solid");
  await expect(members).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("Status and next steps.", { exact: true })).toBeHidden();

  await page.keyboard.press("Tab");
  await expect(page.getByRole("tabpanel", { name: "Members" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(members).toBeFocused();
});

test("a tab outside of the visible area scrolls into view", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/tabs");
  const tabs = page.getByRole("tablist", { name: "Month" });
  await tabs.getByRole("tab", { name: "January" }).press("End");
  await expect(tabs.getByRole("tab", { name: "October" })).toBeInViewport({ ratio: 0.9 });
});
