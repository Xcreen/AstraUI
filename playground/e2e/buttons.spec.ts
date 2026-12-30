import { expect, test } from "@playwright/test";

test("loading keeps focus and restores the button after saving", async ({ page }) => {
  await page.goto("/button");
  const save = page.getByRole("button", { name: "Save", exact: true });
  await save.press("Enter");
  const saving = page.getByRole("button", { name: "Saving…" });
  await expect(saving).toBeFocused();
  await expect(saving).toHaveAttribute("aria-busy", "true");
  await expect(saving).toBeDisabled();
  await expect(save).toBeFocused();
  await expect(save).toBeEnabled();
});

test("Tab skips disabled buttons and shows the focus ring on the enabled child", async ({ page }) => {
  await page.goto("/button-group");
  await page.getByRole("button", { name: "More export options" }).focus();
  await page.keyboard.press("Tab");
  const enabled = page.getByRole("button", { name: "Enabled", exact: true });
  await expect(enabled).toBeFocused();
  await expect(enabled).toHaveCSS("outline-style", "solid");
  await expect(enabled).not.toHaveCSS("outline-width", "0px");
});

test("keyboard toggles an enabled button but leaves an aria-disabled button focused and unchanged", async ({ page }) => {
  await page.goto("/toggle-button");
  const mute = page.getByRole("button", { name: "Mute", exact: true });
  await mute.press("Enter");
  await expect(mute).toHaveAttribute("aria-pressed", "true");
  await mute.press("Space");
  await expect(mute).toHaveAttribute("aria-pressed", "false");

  const disabled = page.getByRole("button", { name: "Focusable but disabled" });
  await expect(disabled).toBeDisabled();
  await disabled.focus();
  for (const key of ["Enter", "Space"]) {
    await page.keyboard.press(key);
    await expect(disabled).toBeFocused();
    await expect(disabled).toHaveAttribute("aria-pressed", "false");
  }
});

test("single and multiple selections work after hydration", async ({ page }) => {
  await page.goto("/toggle-button-group");
  const alignment = page.getByRole("group", { name: "Text alignment, never empty" });
  const left = alignment.getByRole("button", { name: "Align left" });
  const center = alignment.getByRole("button", { name: "Align center" });
  await center.press("Space");
  await expect(left).toHaveAttribute("aria-pressed", "false");
  await center.press("Enter");
  await expect(center).toHaveAttribute("aria-pressed", "true");

  const format = page.getByRole("group", { name: "Format", exact: true });
  await format.getByRole("button", { name: "Underline" }).press("Space");
  await expect(format.getByRole("button", { pressed: true })).toHaveText(["Bold", "Italic", "Underline"]);
});

test("a menu in a group keeps its frame, and the last button its round corners", async ({ page }) => {
  await page.goto("/menu");
  const more = page.getByRole("button", { name: "More save options" });
  await expect(more).not.toHaveCSS("border-top-right-radius", "0px");
  await expect(more).toHaveCSS("border-top-left-radius", "0px");
  await more.click();
  const menu = page.getByRole("menu", { name: "More save options" });
  await expect(menu).toHaveCSS("border-left-width", "1px");
  await expect(menu).not.toHaveCSS("border-top-left-radius", "0px");
});
