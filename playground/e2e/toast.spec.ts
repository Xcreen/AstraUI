import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/toast"));

test("queues messages, pauses while hovered and continues afterwards", async ({ page }) => {
  await page.getByRole("button", { name: "Show five messages" }).click();
  const messages = page.getByText(/^Message \d of 5$/);
  await expect(messages).toHaveCount(3);
  await messages.first().hover();
  await page.waitForTimeout(2500);
  await expect(messages).toHaveText(["Message 1 of 5", "Message 2 of 5", "Message 3 of 5"]);

  await page.mouse.move(0, 0);
  await expect(messages).toHaveText(["Message 4 of 5", "Message 5 of 5"]);
  await expect(messages).toHaveCount(0);
});

test("continues after a click on the close button removed the last message under the mouse", async ({ page }) => {
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeHidden();
  await page.mouse.move(0, 0);
  await page.getByRole("button", { name: "Show five messages" }).press("Enter");
  await expect(page.getByText("Message 5 of 5", { exact: true })).toBeVisible({ timeout: 4000 });
});

test("an action inside is usable by keyboard and returns the focus", async ({ page }) => {
  const save = page.getByRole("button", { name: "Save", exact: true });
  await page.getByRole("button", { name: "Delete file" }).click();
  await expect(page.getByText("No files", { exact: true })).toBeVisible();
  await save.focus();
  await page.keyboard.press("Tab");
  const undo = page.getByRole("button", { name: "Undo" });
  await expect(undo).toBeFocused();
  await expect(undo).toHaveCSS("outline-style", "solid");
  await undo.press("Enter");
  await expect(page.getByText("report.pdf", { exact: true })).toBeVisible();
  await expect(save).toBeFocused();
});

test("messages are usable in an open dialog and stay when it closes", async ({ page }) => {
  await page.getByRole("button", { name: "Invite", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Invite" });
  await dialog.getByRole("button", { name: "Check" }).click();
  const area = page.getByRole("region", { name: "Notifications" });
  await area.getByRole("button", { name: "Close" }).click();
  await expect(area.getByText("Not possible")).toBeHidden();
  await expect(dialog).toBeVisible();

  await dialog.getByRole("button", { name: "Send and close" }).click();
  await expect(dialog).toBeHidden();
  await expect(area.getByText("Invitation sent")).toBeInViewport({ ratio: 1 });
});

test("messages fit narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.getByRole("button", { name: "Save", exact: true }).click();
  const box = (await page.getByRole("region", { name: "Notifications" }).boundingBox())!;
  expect(box.x).toBeGreaterThan(0);
  expect(box.x + box.width).toBeLessThan(320);
  expect(box.y + box.height).toBeLessThan(600);
});
