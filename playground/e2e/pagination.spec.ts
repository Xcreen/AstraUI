import { expect, test } from "@playwright/test";

test("links load the data of the page on the server", async ({ page }) => {
  await page.goto("/pagination");
  await expect(page.getByText("Orders 1 to 10", { exact: true })).toBeVisible();
  const orders = page.getByRole("navigation", { name: "Orders" });
  await orders.getByRole("link", { name: "5", exact: true }).click();
  await expect(page.getByText("Orders 41 to 50", { exact: true })).toBeVisible();
  await expect(page).toHaveURL("/pagination?page=5");
  await expect(orders.getByRole("link", { name: "5", exact: true })).toHaveAttribute("aria-current", "page");
});

test("the next arrow keeps the focus up to the last page", async ({ page }) => {
  await page.goto("/pagination?page=11");
  const next = page.getByRole("navigation", { name: "Orders" }).getByRole("link", { name: "Next page" });
  await next.press("Enter");
  await expect(page.getByText("Orders 111 to 120", { exact: true })).toBeVisible();
  await expect(next).toBeFocused();
  await expect(next).toHaveAttribute("aria-disabled", "true");
});

test("a chosen page number keeps the focus when the numbers move", async ({ page }) => {
  await page.goto("/pagination");
  const five = page.getByRole("navigation", { name: "Photos" }).getByRole("button", { name: "5", exact: true });
  await five.press("Enter");
  await expect(five).toHaveAttribute("aria-current", "page");
  await expect(five).toBeFocused();
});
