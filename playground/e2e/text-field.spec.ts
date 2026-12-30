import { expect, test } from "@playwright/test";

test("an invalid email address is announced with help text and error", async ({ page }) => {
  await page.goto("/text-field");
  const email = page.getByRole("textbox", { name: "Work email", exact: true });
  await expect(email).toHaveAccessibleDescription("We only use it for receipts.");

  await email.fill("ada@");
  await email.press("Enter");
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription("We only use it for receipts. Enter a complete email address.");
  await expect(email).toHaveAttribute("aria-invalid", "true");
});

test("a long help text wraps at the width of the input", async ({ page }) => {
  await page.goto("/text-field");
  const width = async (locator: ReturnType<typeof page.locator>) => (await locator.boundingBox())!.width;
  const input = page.getByRole("textbox", { name: "Project" });
  expect(await width(input)).toBe(320);
  expect(await width(page.getByText(/^The input takes the width/))).toBe(320);
});

test("a required input that was left empty looks invalid, like its label", async ({ page }) => {
  await page.goto("/text-field");
  const [input, label] = [page.getByLabel("Name", { exact: true }), page.locator("label", { hasText: "Name" }).first()];
  const color = await label.evaluate((element) => getComputedStyle(element).color);
  await input.fill("Ada");
  await input.fill("");
  await expect(label).toHaveCSS("color", color);
  await input.blur();
  await expect(label).not.toHaveCSS("color", color);
  await expect(input).toHaveCSS("border-top-color", await label.evaluate((element) => getComputedStyle(element).color));
});
