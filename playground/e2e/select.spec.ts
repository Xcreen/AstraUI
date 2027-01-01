import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/select"));

test("works with the keyboard alone and returns the focus", async ({ page }) => {
  const country = page.getByRole("combobox", { name: "Country" });
  const list = page.getByRole("listbox", { name: "Country" });
  await country.press("ArrowDown");
  await expect(list).toBeFocused();
  await expect(country).toHaveAttribute("aria-expanded", "true");
  await expect(list.locator("[data-active]")).toHaveText("Austria");

  await page.keyboard.press("g");
  await page.keyboard.press("Enter");
  await expect(list).toBeHidden();
  await expect(country).toBeFocused();
  await expect(country).toHaveText("Germany");
  await expect(country).toHaveAttribute("aria-expanded", "false");

  await country.press("Enter");
  await expect(list.locator("[data-active]")).toHaveText("Germany");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(list).toBeHidden();
  await expect(country).toHaveText("Germany");
  await expect(country).toBeFocused();
});

test("Tab closes the list and goes on to the next field", async ({ page }) => {
  await page.getByRole("combobox", { name: "Languages" }).press("Enter");
  const list = page.getByRole("listbox", { name: "Languages" });
  await expect(list).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(list).toBeHidden();
  await expect(page.getByRole("button", { name: "Clear" })).toBeFocused();
});

test("with several options, the list stays open and is as wide as the button", async ({ page }) => {
  const languages = page.getByRole("combobox", { name: "Languages" });
  await languages.click();
  const list = page.getByRole("listbox", { name: "Languages" });
  await list.getByRole("option", { name: "Italian" }).click();
  await expect(languages).toHaveText("English, Italian");
  await expect(list).toBeVisible();
  expect((await list.boundingBox())!.width).toBeGreaterThan((await languages.boundingBox())!.width - 3);
  await languages.click();
  await expect(list).toBeHidden();
});

test("a long list opens at the selected option and stays in the window", async ({ page }) => {
  await page.getByRole("combobox", { name: "Month" }).click();
  const list = page.getByRole("listbox", { name: "Month" });
  await expect(list.getByRole("option", { name: "December" })).toBeInViewport({ ratio: 1 });
  await expect(list).toBeInViewport({ ratio: 1 });
});

test("a form checks, sends and resets it", async ({ page }) => {
  const plan = page.getByRole("combobox", { name: "Plan" });
  await page.getByRole("button", { name: "Send" }).click();
  await expect(plan).toBeFocused();
  await expect(plan).toHaveAttribute("aria-invalid", "true");

  await plan.click();
  await page.getByRole("option", { name: "Team" }).click();
  await expect(plan).not.toHaveAttribute("aria-invalid");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(plan).toHaveText("Choose a plan");
  await plan.click();
  await page.getByRole("option", { name: "Free" }).click();
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("Sent: free")).toBeVisible();
});

test("in a modal dialog, Escape closes the list first", async ({ page }) => {
  await page.getByRole("button", { name: "Invite" }).click();
  const dialog = page.getByRole("dialog", { name: "Invite" });
  await dialog.getByRole("combobox", { name: "Role" }).click();
  const list = dialog.getByRole("listbox", { name: "Role" });
  await list.getByRole("option", { name: "Editor" }).click();
  await expect(dialog.getByRole("combobox", { name: "Role" })).toHaveText("Editor");
  await page.keyboard.press("Enter");
  await expect(list).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(list).toBeHidden();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("with a search field, typing narrows the list, and the next time it starts again", async ({ page }) => {
  const zone = page.getByRole("combobox", { name: "Time zone" });
  const popup = page.getByRole("dialog", { name: "Time zone" });
  const search = popup.getByRole("combobox", { name: "Search" });
  const list = popup.getByRole("listbox", { name: "Time zone" });
  await zone.press("Enter");
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");
  await list.hover();
  await page.mouse.wheel(0, 2000);
  await expect(list.locator("[data-active]")).not.toBeInViewport();

  await page.keyboard.type("europe/b");
  await expect(list.locator("[data-active]")).toBeInViewport({ ratio: 1 });
  await page.keyboard.type("erl");
  await expect(list.getByRole("option")).toHaveText(["Europe/Berlin"]);
  expect((await popup.boundingBox())!.width).toBeGreaterThan((await zone.boundingBox())!.width - 1);
  await page.keyboard.press("Enter");
  await expect(popup).toBeHidden();
  await expect(zone).toHaveText("Europe/Berlin");
  await expect(zone).toBeFocused();

  await zone.press("ArrowDown");
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");
  await expect(list.locator("[data-active]")).toHaveText("Europe/Berlin");
  await expect(list.locator("[data-active]")).toBeInViewport({ ratio: 1 });
  await page.keyboard.type("x");
  await page.keyboard.press("Escape");
  await expect(popup).toBeHidden();
  await expect(zone).toHaveText("Europe/Berlin");
  await expect(zone).toBeFocused();
});

test("with a search field, clicks leave the focus there, and Tab goes on to the next field", async ({ page }) => {
  const destinations = page.getByRole("combobox", { name: "Destinations" });
  const popup = page.getByRole("dialog", { name: "Destinations" });
  const search = popup.getByRole("combobox", { name: "Search countries" });
  await page.getByRole("combobox", { name: "Time zone" }).focus();
  await destinations.click();
  await popup.getByRole("option", { name: "Italy" }).click();
  await expect(destinations).toHaveText("Italy");
  await expect(search).toBeFocused();
  await search.fill("narnia");
  await popup.getByText("No such country").click();
  await expect(search).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(popup).toBeHidden();
  await expect(page.getByRole("combobox", { name: "Time zone" })).toBeFocused();
});
