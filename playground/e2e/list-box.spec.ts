import { expect, test } from "@playwright/test";

test("Tab enters at the selected option, arrow keys move and scroll, Space selects", async ({ page }) => {
  await page.goto("/list-box");
  const country = page.getByRole("listbox", { name: "Country", exact: true });
  await page.getByRole("button", { name: "Toggle dark mode" }).focus();
  await page.keyboard.press("Tab");
  await expect(country).toBeFocused();
  const active = country.locator("[data-active]");
  await expect(active).toHaveText("Germany");
  await expect(active).toHaveCSS("outline-style", "solid");

  await page.keyboard.press("ArrowDown");
  await expect(active).toHaveText("Italy");
  await expect(country.getByRole("option", { selected: true })).toHaveText("Germany");
  await page.keyboard.press("Space");
  await expect(country.getByRole("option", { selected: true })).toHaveText("Italy");

  const destination = page.getByRole("listbox", { name: "Destination" });
  await destination.focus();
  await page.keyboard.press("End");
  await expect(destination.getByRole("option", { name: "Italy" })).toBeInViewport({ ratio: 1 });
});

test("a click selects without the keyboard ring", async ({ page }) => {
  await page.goto("/list-box");
  const countries = page.getByRole("listbox", { name: "Countries" });
  await countries.getByRole("option", { name: "Italy" }).click();
  await expect(countries.getByRole("option", { selected: true })).toHaveText(["Austria", "France", "Italy"]);
  await expect(countries.locator("[data-active]")).toHaveCount(0);
});

test("selected options next to each other form one block with round outer corners", async ({ page }) => {
  await page.goto("/list-box");
  const countries = page.getByRole("listbox", { name: "Countries" });
  const corners = (name: string) =>
    countries.getByRole("option", { name }).evaluate((option) => {
      const { borderTopLeftRadius, borderBottomRightRadius } = getComputedStyle(option);
      return [borderTopLeftRadius, borderBottomRightRadius];
    });
  expect(await corners("Austria")).toEqual(["6px", "6px"]);
  await countries.getByRole("option", { name: "Belgium" }).click();
  expect(await corners("Austria")).toEqual(["6px", "0px"]);
  expect(await corners("Belgium")).toEqual(["0px", "0px"]);
  expect(await corners("France")).toEqual(["0px", "6px"]);
});
