import { expect, test } from "@playwright/test";

test("a required group blocks the form until one checkbox is checked", async ({ page }) => {
  await page.goto("/checkbox-group");
  const group = page.getByRole("group", { name: "How can we reach you?", exact: true });
  const [email, phone] = [group.getByRole("checkbox", { name: "Email" }), group.getByRole("checkbox", { name: "Phone" })];
  const output = page.locator("output");

  await page.getByRole("button", { name: "Send" }).click();
  await expect(email).toBeFocused();
  await expect(output).toBeEmpty();
  // The legend and every checkbox show what is missing.
  const legend = group.locator("legend");
  const error = await legend.evaluate((element) => getComputedStyle(element).color);
  await expect(email).toHaveCSS("border-top-color", error);
  await expect(phone).toHaveCSS("border-top-color", error);

  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await page.keyboard.press("Enter");
  await expect(output).toHaveText("Sent: phone");
  await expect(legend).not.toHaveCSS("color", error);

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(phone).not.toBeChecked();
  await email.press("Space");
  await email.press("Enter");
  await expect(output).toHaveText("Sent: email");
});

test("a disabled group does not change", async ({ page }) => {
  await page.goto("/checkbox-group");
  // Without force, Playwright would wait until the checkbox is enabled.
  await page.getByText("Support", { exact: true }).click({ force: true });
  await expect(page.getByRole("checkbox", { name: "Support" })).not.toBeChecked();
});

test("the group error is part of its description", async ({ page }) => {
  await page.goto("/checkbox-group");
  const group = page.getByRole("group", { name: "Days" });
  await group.getByRole("checkbox", { name: "Wednesday" }).check();
  await expect(group).toHaveAccessibleDescription("2 of 2 chosen");
  await group.getByRole("checkbox", { name: "Friday" }).check();
  await expect(group).toHaveAccessibleDescription("3 of 2 chosen Choose at most two days.");
});
