import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/combo-box"));

test("suggests while typing, and the focus stays in the field", async ({ page }) => {
  const country = page.getByRole("combobox", { name: "Country" });
  const list = page.getByRole("listbox", { name: "Country" });
  await country.pressSequentially("g");
  await expect(list.getByRole("option")).toHaveText(["Belgium", "Germany", "Greece"]);
  const [field, popup] = [(await country.boundingBox())!, (await list.boundingBox())!];
  expect(popup.y).toBeGreaterThanOrEqual(field.y + field.height);
  expect(Math.abs(popup.x - field.x)).toBeLessThan(2);
  expect(popup.width).toBeGreaterThan(field.width - 3);

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(list.locator("[data-active]")).toHaveText("Germany");
  await page.keyboard.press("Enter");
  await expect(country).toHaveValue("Germany");
  await expect(country).toBeFocused();
  await expect(list).toBeHidden();
});

test("opens with a click and closes with a click elsewhere", async ({ page }) => {
  const country = page.getByRole("combobox", { name: "Country" });
  const list = page.getByRole("listbox", { name: "Country" });
  await country.click();
  await expect(list).toBeVisible();
  await country.click();
  await expect(list).toBeVisible();
  await list.getByRole("option", { name: "Italy" }).click();
  await expect(country).toHaveValue("Italy");
  await expect(country).toBeFocused();
  await country.click();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(list).toBeHidden();
});

test("shows options that arrive later", async ({ page }) => {
  await page.getByRole("combobox", { name: "City" }).pressSequentially("ber");
  await expect(page.getByText("Loading…")).toBeVisible();
  await expect(page.getByRole("listbox", { name: "City" }).getByRole("option")).toHaveText(["Berlin", "Bern"]);
  await expect(page.getByText("Loading…")).toBeHidden();
  await page.getByRole("combobox", { name: "City" }).fill("xyz");
  await expect(page.getByText("No results")).toBeVisible();
});

test("in a modal dialog, Escape closes the list first", async ({ page }) => {
  await page.getByRole("button", { name: "Assign" }).click();
  const dialog = page.getByRole("dialog", { name: "Assign" });
  await dialog.getByRole("combobox", { name: "Assignee" }).pressSequentially("gr");
  await expect(dialog.getByRole("option", { name: "Grace" })).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(dialog.getByRole("option", { name: "Grace" })).toBeHidden();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
