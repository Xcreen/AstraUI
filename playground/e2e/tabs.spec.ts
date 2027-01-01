import { expect, type Locator, test } from "@playwright/test";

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

/** Where the line or background of a tab is, and where the tab itself is. */
const positions = (tab: Locator) =>
  tab.evaluate((element: HTMLElement) => {
    const { left, width, visibility } = getComputedStyle(element, "::after");
    const box = element.getBoundingClientRect();
    const list = element.parentElement!;
    return {
      visibility,
      indicator: [parseFloat(left), parseFloat(width)].map(Math.round),
      tab: [box.left - list.getBoundingClientRect().left + list.scrollLeft, box.width].map(Math.round),
    };
  });

for (const [indicator, list, from, to] of [
  ["line", "Month", "January", "March"],
  ["background", "Period", "Day", "Quarter"],
])
  test(`the ${indicator} slides from the old tab to the new one`, async ({ page }) => {
    await page.goto("/tabs");
    // So slow that it does not end on its own during a test.
    await page.addStyleTag({ content: ":root { --astra-tab-duration: 60s; }" });
    const tabs = page.getByRole("tablist", { name: list });
    const oldTab = tabs.getByRole("tab", { name: from });
    const newTab = tabs.getByRole("tab", { name: to });
    const start = await positions(oldTab);
    expect(start).toEqual({ visibility: "visible", indicator: start.tab, tab: start.tab });

    await newTab.click();
    await newTab.evaluate((element) =>
      element.getAnimations({ subtree: true }).forEach((item) => {
        item.pause();
        item.currentTime = 0;
      }),
    );
    expect(await positions(newTab)).toMatchObject({ visibility: "visible", indicator: start.tab });
    expect((await positions(oldTab)).visibility).toBe("hidden");

    await newTab.evaluate((element) => element.getAnimations({ subtree: true }).forEach((item) => item.finish()));
    const end = await positions(newTab);
    expect(end.indicator).toEqual(end.tab);
  });

test("with reduced motion, the line is at the new tab at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/tabs");
  await page.addStyleTag({ content: ":root { --astra-tab-duration: 60s; }" });
  const billing = page.getByRole("tab", { name: "Billing" });
  await billing.click();
  const { indicator, tab } = await positions(billing);
  expect(indicator).toEqual(tab);
});
