import { expect, type Locator, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/dialog"));

test("keeps Tab inside, closes with Escape and returns the focus to the button", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Show details" });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Order details" });
  await expect(dialog).toBeFocused();
  await expect(dialog).toHaveCSS("outline-style", "solid");

  for (let press = 0; press < 4; press++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => !document.querySelector("main > section button:focus:not(dialog *)"))).toBe(true);
  }

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("autoFocus sets the start focus, and saving returns it to the button", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Edit name" });
  await trigger.click();
  const input = page.getByRole("textbox", { name: "Name" });
  await expect(input).toBeFocused();
  await input.fill("Grace");
  await input.press("Enter");
  await expect(page.getByText("Hello Grace")).toBeVisible();
  await expect(trigger).toBeFocused();
});

test("Escape closes only the inner dialog and never bypasses the parent", async ({ page }) => {
  await page.getByRole("button", { name: "Write message" }).click();
  const outer = page.getByRole("dialog", { name: "New message" });
  const inner = page.getByRole("alertdialog", { name: "Discard message?" });
  const text = page.getByRole("textbox", { name: "Message" });
  await text.fill("Hi");

  // Without a click in between, Chrome would let one Escape close both dialogs, so repeat it.
  for (let round = 0; round < 3; round++) {
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Keep writing" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(inner).toBeHidden();
    await expect(outer).toBeVisible();
    await expect(text).toHaveValue("Hi");
  }

  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Discard", exact: true }).click();
  await expect(outer).toBeHidden();
});

test("Escape closes whatever is open inside first, then the dialog", async ({ page }) => {
  const task = page.getByRole("button", { name: "Task", exact: true });
  await task.press("Enter");
  await page.getByRole("menuitem", { name: "Edit…" }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Edit task" });
  await expect(dialog).toBeFocused();

  const escape = async (inside: Locator) => {
    await expect(inside).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Escape");
    await expect(inside).toBeHidden();
    await expect(dialog).toBeVisible();
  };
  await dialog.getByRole("combobox", { name: "Owner" }).click();
  await escape(dialog.getByRole("option", { name: "Grace" }));
  await dialog.getByRole("combobox", { name: "Reviewer" }).pressSequentially("gr");
  await escape(dialog.getByRole("option", { name: "Grace" }));
  await dialog.getByRole("button", { name: "Details" }).press("Enter");
  await escape(dialog.getByText("Created yesterday"));
  await dialog.getByRole("button", { name: "More" }).press("Enter");
  await escape(dialog.getByRole("menuitem", { name: "Duplicate" }));
  await dialog.getByRole("button", { name: "Details" }).focus();
  await page.keyboard.press("Tab");
  await escape(dialog.getByRole("tooltip"));

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(task).toBeFocused();
});

test("fits narrow screens, keeps the page still and closes on a click outside", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.getByRole("button", { name: "Read terms" }).click();
  const dialog = page.getByRole("dialog", { name: "Terms" });
  const box = (await dialog.boundingBox())!;
  expect(box.x).toBeGreaterThan(0);
  expect(box.x + box.width).toBeLessThan(320);
  expect(box.y + box.height).toBeLessThan(600);

  const before = await page.evaluate(() => scrollY);
  await page.mouse.move(160, 300);
  await page.mouse.wheel(0, 5000);
  await expect.poll(() => dialog.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await page.mouse.wheel(0, 5000);
  expect(await page.evaluate(() => scrollY)).toBe(before);

  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});
