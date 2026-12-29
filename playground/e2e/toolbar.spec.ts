import { expect, test } from "@playwright/test";

test("arrow keys move between the tools, Tab goes through the toolbar in one step", async ({ page }) => {
  await page.goto("/toolbar");
  await page.getByRole("button", { name: "Toggle dark mode" }).focus();
  await page.keyboard.press("Tab");
  const text = page.getByRole("toolbar", { name: "Text" });
  await expect(text.getByRole("button", { name: "Bold" })).toBeFocused();

  for (const name of ["Italic", "Align left", "Align center"]) {
    await page.keyboard.press("ArrowRight");
    await expect(text.getByRole("button", { name })).toBeFocused();
  }
  await page.keyboard.press("ArrowRight");
  await expect(text.getByRole("link", { name: "Help" })).toBeFocused();

  await page.keyboard.press("Home");
  await page.keyboard.press("Tab");
  const files = page.getByRole("toolbar", { name: "Files" });
  await expect(files.getByRole("button", { name: "New" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Shift+Tab");
  await expect(text.getByRole("link", { name: "Help" })).toBeFocused();
});

test("a text field keeps the arrow keys, Tab goes on from there", async ({ page }) => {
  await page.goto("/toolbar");
  const search = page.getByRole("searchbox", { name: "Search files" });
  await search.fill("ab");
  await search.press("ArrowLeft");
  await expect(search).toBeFocused();
  await search.press("Tab");
  await expect(page.getByRole("button", { name: "Upload" })).toBeFocused();
});

test("an open popover of a tool keeps its own keys", async ({ page }) => {
  await page.goto("/toolbar");
  const filter = page.getByRole("button", { name: "Filter" });
  const checkbox = page.getByRole("checkbox", { name: "Only open tickets" });

  await filter.press("Enter");
  await expect(checkbox).toBeVisible();
  await filter.press("ArrowRight");
  await expect(page.getByRole("button", { name: "Export" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(filter).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(checkbox).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(checkbox).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(filter).toBeFocused();
});
