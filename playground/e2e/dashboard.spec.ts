import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/dashboard"));

test("finds orders, changes them and brings deleted ones back", async ({ page }) => {
  const table = page.getByRole("region", { name: "Orders" });
  const count = page.getByText(/^\d+ orders$/).last();
  const search = page.getByRole("searchbox", { name: "Search orders" });

  await page.getByRole("button", { name: "3", exact: true }).click();
  await expect(table.getByRole("rowheader")).toHaveText(["1002", "1001"]);
  await search.fill("ada");
  await expect(table.getByRole("rowheader")).toHaveText(["1012", "1007", "1002"]);

  await page.getByRole("button", { name: "Actions for order 1012" }).click();
  await page.getByRole("menuitem", { name: "Mark as shipped" }).click();
  await expect(table.getByRole("row", { name: "1012" })).toContainText("Shipped");
  await expect(page.getByText("Open orders waiting for payment: 2")).toBeVisible();

  await table.getByRole("checkbox", { name: "Select all orders" }).check();
  await page.getByRole("group", { name: "Selected orders" }).getByRole("button", { name: "Delete" }).click();
  await expect(table).toContainText("No order fits.");
  await expect(count).toBeFocused();
  await search.fill("");
  await expect(count).toHaveText("9 orders");

  await page.getByRole("button", { name: "Undo" }).click();
  await expect(count).toHaveText("12 orders");
  await expect(table.getByRole("rowheader").first()).toHaveText("1012");
});

test("filters by status until the chip is removed", async ({ page }) => {
  const rows = page.getByRole("region", { name: "Orders" }).getByRole("rowheader");
  await page.getByRole("combobox", { name: "Status" }).click();
  await page.getByRole("option", { name: "Returned" }).click();
  await page.keyboard.press("Escape");
  await expect(rows).toHaveText(["1007"]);
  await page.getByRole("button", { name: "Remove Returned" }).click();
  await expect(rows).toHaveCount(5);
});

test("adds a new order, but not one that is too expensive", async ({ page }) => {
  await page.getByRole("button", { name: "New order" }).click();
  const dialog = page.getByRole("dialog", { name: "New order" });
  await dialog.getByRole("combobox", { name: "Customer" }).fill("gra");
  await page.getByRole("option", { name: "Grace Hopper" }).click();
  await dialog.getByRole("combobox", { name: "Payment" }).click();
  await page.getByRole("option", { name: "Invoice" }).click();

  const total = dialog.getByRole("spinbutton", { name: "Total in euros" });
  await total.fill("5001");
  await dialog.getByRole("button", { name: "Create" }).click();
  await expect(dialog.getByText("Orders can have a total of up to")).toBeVisible();

  await total.fill("99.5");
  await dialog.getByRole("button", { name: "Create" }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("row", { name: "1013" })).toContainText("Grace HopperOpen€99.50");
});

test("settings change the table and the hints, the period changes the numbers", async ({ page }) => {
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("option", { name: "Status" }).click();
  await page.getByText("Show hints").click();
  await page.getByRole("button", { name: "Done" }).click();
  await expect(page.getByRole("columnheader", { name: "Status" })).toHaveCount(0);
  await expect(page.getByRole("status").filter({ hasText: "Open orders waiting" })).toHaveCount(0);

  await page.getByRole("button", { name: "Week" }).click();
  await expect(page.getByText("€4,280.00")).toBeVisible();
});
