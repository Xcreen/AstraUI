import { expect, test } from "@playwright/test";

for (const name of ["Project", "Email"]) {
  test(`border and focus ring of "${name}" look like one frame, also while hovered`, async ({ page }) => {
    await page.goto("/input");
    const input = page.getByRole("textbox", { name, exact: true });
    await input.click();
    await expect(input).toHaveCSS("outline-style", "solid");
    await expect(input).toHaveCSS("outline-offset", "0px");
    const sameColor = () =>
      input.evaluate((element) => {
        const { borderColor, outlineColor } = getComputedStyle(element);
        return borderColor === outlineColor;
      });
    await expect.poll(sameColor).toBe(true);
  });
}
