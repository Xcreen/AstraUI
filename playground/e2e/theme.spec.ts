import { expect, type Locator, test } from "@playwright/test";

// Let the browser resolve color-mix() and palette colors to sRGB before comparing them.
function contrast(control: Locator, foreground: "color" | "borderTopColor") {
  return control.evaluate((element, property) => {
    const context = document.createElement("canvas").getContext("2d")!;
    function luminance(color: string) {
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const [r, g, b] = Array.from(context.getImageData(0, 0, 1, 1).data, (byte) => {
        const c = byte / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    const style = getComputedStyle(element);
    // Unchecked choices have a transparent background.
    context.fillStyle = getComputedStyle(document.body).backgroundColor;
    context.fillRect(0, 0, 1, 1);
    const a = luminance(style.backgroundColor);
    const b = luminance(style[property]);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }, foreground);
}

test("light input fields have softer borders than unchecked choices", async ({ page }) => {
  await page.goto("/form");
  const name = page.getByRole("textbox", { name: "Name" });
  const music = page.getByRole("checkbox", { name: "Music" });
  const border = await name.evaluate((element) => getComputedStyle(element).borderTopColor);
  const choiceContrast = await contrast(music, "borderTopColor");
  expect(choiceContrast).toBeGreaterThanOrEqual(3);
  expect(await contrast(name, "borderTopColor")).toBeLessThan(choiceContrast);
  await expect(page.getByRole("combobox", { name: "Country" })).toHaveCSS("border-top-color", border);
  await expect(page.getByRole("textbox", { name: "Details" })).toHaveCSS("border-top-color", border);
});

test("primary actions stand apart from selected buttons in both themes", async ({ page }) => {
  await page.goto("/dashboard");
  await page.addStyleTag({ content: "button { transition: none }" });
  const action = page.getByRole("button", { name: "New order" });
  const month = page.getByRole("button", { name: "Month" });
  const current = page.getByRole("button", { name: "1", exact: true });

  for (const dark of [false, true]) {
    if (dark) await page.getByRole("button", { name: "Toggle dark mode" }).click();
    const selection = await month.evaluate((element) => getComputedStyle(element).backgroundColor);
    await expect(current).toHaveCSS("background-color", selection);
    await expect(action).not.toHaveCSS("background-color", selection);
    await expect(month).toHaveCSS("box-shadow", /inset/);
    await expect(current).toHaveCSS("box-shadow", /inset/);
    expect(await contrast(action, "color")).toBeGreaterThanOrEqual(4.5);
    expect(await contrast(month, "color")).toBeGreaterThanOrEqual(4.5);
  }
});

test("hover preserves the system highlight in forced colors", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/toggle-button");
  await page.addStyleTag({ content: "button { transition: none }" });
  const pressed = page.getByRole("button", { name: "Pressed at the start" });
  const highlight = await pressed.evaluate((element) => getComputedStyle(element).backgroundColor);
  await pressed.hover();
  await expect(pressed).toHaveCSS("background-color", highlight);
});
