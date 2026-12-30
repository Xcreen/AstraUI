import { expect, test } from "@playwright/test";

for (const [name, side] of [
  ["Menu", "left"],
  ["Filter", "right"],
] as const) {
  test(`fills the ${side} edge, closes with Escape and on a click outside, and returns the focus`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 600 });
    await page.goto("/drawer");
    const trigger = page.getByRole("button", { name, exact: true });
    const drawer = page.getByRole("dialog", { name });

    await trigger.press("Enter");
    await expect(drawer).toBeFocused();
    const edges = () =>
      drawer.evaluate((element) => {
        const { left, right, top, bottom } = element.getBoundingClientRect();
        return { left: left === 0, right: right === innerWidth, top, bottom };
      });
    await expect.poll(edges).toEqual({ left: side === "left", right: side === "right", top: 0, bottom: 600 });
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(trigger).toBeFocused();

    await trigger.press("Enter");
    await expect.poll(edges).toMatchObject({ [side]: true });
    await page.mouse.click(side === "left" ? 315 : 5, 300);
    await expect(drawer).toBeHidden();
    await expect(trigger).toBeFocused();
  });
}
