import { expect, test } from "@playwright/test";

test("a label shows the state of the input after it", async ({ page }) => {
  await page.goto("/label");
  const label = (text: string) => page.locator("label", { hasText: text });
  const asterisk = (text: string) =>
    label(text).evaluate((element) => getComputedStyle(element, "::after").content.includes("*"));

  expect(await asterisk("Email")).toBe(true);
  expect(await asterisk("City")).toBe(false);
  expect(await asterisk("Nickname")).toBe(false);

  await expect(label("Plan")).not.toHaveCSS("opacity", "1");
  await expect(label("City")).toHaveCSS("opacity", "1");

  const error = await page.locator("#password-error").evaluate((element) => getComputedStyle(element).color);
  await expect(label("Password")).toHaveCSS("color", error);
  await expect(label("City")).not.toHaveCSS("color", error);
});

test("a click on the label focuses the input, whose name has no asterisk", async ({ page }) => {
  await page.goto("/label");
  await page.locator("label", { hasText: "Email" }).click();
  await expect(page.getByRole("textbox", { name: "Email", exact: true })).toBeFocused();
});
