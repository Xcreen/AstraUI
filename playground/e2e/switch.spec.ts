import { expect, test } from "@playwright/test";

test("Space turns a switch on and off, and its thumb moves", async ({ page }) => {
  await page.goto("/switch");
  const input = page.getByRole("switch", { name: "Dark mode" });
  const thumb = input.locator("+ svg");
  const offset = async () => (await thumb.boundingBox())!.x - (await input.boundingBox())!.x;

  await input.focus();
  await expect(input).toHaveCSS("outline-style", "solid");
  expect(await offset()).toBe(0);
  await page.keyboard.press("Space");
  await expect(input).toBeChecked();
  await expect.poll(offset).toBeGreaterThan(10);
  await page.keyboard.press("Space");
  await expect(input).not.toBeChecked();
  await expect.poll(offset).toBe(0);
});

test("the thumb of a switch that is on is at the left in right-to-left text", async ({ page }) => {
  await page.goto("/switch");
  const input = page.getByRole("switch", { name: "Location" });
  await expect(input).toBeChecked();
  const [track, thumb] = [await input.boundingBox(), await input.locator("+ svg").boundingBox()];
  expect(thumb!.x).toBeCloseTo(track!.x, 0);
});
