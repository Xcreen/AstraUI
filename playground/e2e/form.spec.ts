import { expect, test } from "@playwright/test";

test("a form with all fields shows what is missing, sends everything and resets", async ({ page }) => {
  await page.goto("/form");
  const create = page.getByRole("button", { name: "Create" });
  const country = page.getByRole("combobox", { name: "Country" });
  const topics = page.getByRole("group", { name: "Topics" });
  const labels = ["Name", "Country", "City", "Access", "Topics"].map((text) =>
    page.locator("label, legend").filter({ hasText: new RegExp(`^${text}$`) }),
  );

  await create.click();
  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
  const details = page.locator("label", { hasText: "Details" });
  const normal = await details.evaluate((element) => getComputedStyle(element).color);
  for (const label of labels) await expect(label).not.toHaveCSS("color", normal);

  await page.getByRole("textbox", { name: "Name" }).fill("Concert");
  await country.click();
  await page.getByRole("option", { name: "Greece" }).click();
  await page.getByRole("combobox", { name: "City" }).fill("ath");
  await page.getByRole("option", { name: "Athens" }).click();
  await page.getByText("Public", { exact: true }).click();
  await topics.getByText("Music").click();
  for (const label of labels) await expect(label).toHaveCSS("color", normal);

  await create.click();
  await expect(page.getByText("Concert, greece, athens, public, music, reminder")).toBeVisible();

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(country).toHaveText("Choose a country");
  await expect(page.getByRole("combobox", { name: "City" })).toHaveValue("");
  await expect(topics.getByRole("checkbox", { name: "Music" })).not.toBeChecked();
});
