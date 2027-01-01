import { expect, test } from "@playwright/test";

test("an alert can be closed with the keyboard and shown again, and its button does not make it higher", async ({
  page,
}) => {
  await page.goto("/alert");
  const alert = page.getByRole("status").filter({ hasText: "Your trial ends" });
  const close = alert.getByRole("button", { name: "Close" });
  const { width, height } = (await close.boundingBox())!;
  expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  const withoutButton = page.getByRole("note").filter({ hasText: "severity warn" });
  expect((await alert.boundingBox())!.height).toBe((await withoutButton.boundingBox())!.height);

  await close.press("Enter");
  await expect(alert).toHaveCount(0);
  const show = page.getByRole("button", { name: "Show alert" });
  await expect(show).toBeFocused();
  await show.press("Enter");
  await expect(alert).toBeVisible();
});
