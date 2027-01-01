import { expect, type Locator, type Page, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/toast"));

/** Messages behind the third one are in the page too, but `inert`. */
const shown = (page: Page) => page.getByRole("region", { name: "Notifications" }).locator("> :not([inert])");

const edges = (messages: Locator) =>
  messages.evaluateAll((rooms) =>
    rooms.map((room) => {
      const { top, bottom, width } = room.firstElementChild!.getBoundingClientRect();
      return { top, bottom, width };
    }),
  );

test("stacks messages behind the newest one, opens while hovered and continues afterwards", async ({ page }) => {
  await page.getByRole("button", { name: "Show five messages" }).click();
  const messages = shown(page);
  await expect(messages).toHaveText(["Message 3 of 5", "Message 4 of 5", "Message 5 of 5"]);
  await expect.poll(async () => (await edges(messages)).map(({ top }, i, all) => Math.round(all[2].top - top))).toEqual([24, 12, 0]);
  const [third, second, front] = await edges(messages);
  expect(third.width).toBeLessThan(second.width);
  expect(second.width).toBeLessThan(front.width);
  expect(Math.max(third.bottom, second.bottom)).toBeLessThanOrEqual(front.bottom);

  await messages.last().hover();
  await page.waitForTimeout(2500);
  await expect(messages).toHaveText(["Message 3 of 5", "Message 4 of 5", "Message 5 of 5"]);
  const open = await edges(messages);
  expect(open[1].top - open[0].bottom).toBeCloseTo(12, 0);
  expect(open[2].top - open[1].bottom).toBeCloseTo(12, 0);
  expect(open[0].width).toBe(open[2].width);

  await page.mouse.move(0, 0);
  await expect(messages).toHaveText(["Message 1 of 5", "Message 2 of 5"]);
  await expect(messages).toHaveCount(0);
});

for (const side of ["Left", "Center", "Right"]) {
  for (const edge of ["Top", "Bottom"]) {
    const name = `${edge} ${side.toLowerCase()}`;

    test(`${name}: the newest message is next to the edge of the screen and the others behind it`, async ({ page }) => {
      await page.getByRole("combobox", { name: "Position" }).click();
      await page.getByRole("option", { name }).click();
      await page.getByRole("combobox", { name: "Duration" }).click();
      await page.getByRole("option", { name: "Until closed" }).click();
      for (const severity of ["success", "info", "danger"])
        await page.getByRole("button", { name: severity, exact: true }).click();

      const messages = shown(page);
      await expect(messages).toHaveText([/^success/, /^info/, /^danger/]);
      await expect.poll(() => messages.evaluateAll((rooms) => rooms.some((room) => room.getAnimations({ subtree: true }).length))).toBe(false);
      // How far something is away from the edge, in the direction of the middle of the screen.
      const height = page.viewportSize()!.height;
      const inwards = (all: Awaited<ReturnType<typeof edges>>) =>
        all.map(({ top, bottom }) =>
          (edge === "Top" ? [top, bottom] : [height - bottom, height - top]).map(Math.round),
        );
      const [, , front] = inwards(await edges(messages));
      expect(front[0]).toBe(20);
      const [third, second] = inwards(await edges(messages));
      expect([second[1] - front[1], third[1] - front[1]]).toEqual([12, 24]);
      expect(Math.min(second[0], third[0])).toBeGreaterThanOrEqual(front[0]);

      const box = (await messages.last().boundingBox())!;
      const space = { left: Math.round(box.x), right: Math.round(1280 - box.x - box.width) };
      if (side === "Left") expect(space.left).toBe(20);
      if (side === "Right") expect(space.right).toBe(20);
      if (side === "Center") expect(Math.abs(space.left - space.right)).toBeLessThanOrEqual(1);

      await messages.last().hover();
      await expect.poll(async () => inwards(await edges(messages)).map(([near]) => near)).toEqual([
        20 + 2 * (front[1] - front[0] + 12),
        20 + front[1] - front[0] + 12,
        20,
      ]);
    });
  }
}

test("a tap opens the stack", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, hasTouch: true });
  const page = await context.newPage();
  await page.goto("/toast");
  await page.getByRole("button", { name: "Delete file" }).tap();
  await page.getByRole("button", { name: "Show five messages" }).tap();
  await shown(page).last().tap();
  await page.waitForTimeout(2500);
  const open = await edges(shown(page));
  expect(open[2].top - open[1].bottom).toBeCloseTo(12, 0);
  await context.close();
});

test("with reduced motion, messages do not slide", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addStyleTag({ content: ":root { --astra-overlay-duration: 60s; --astra-toast-duration: 60s; }" });
  await page.getByRole("button", { name: "Save", exact: true }).click();
  const moving = await page
    .getByRole("region", { name: "Notifications" })
    .evaluate((area) => area.getAnimations({ subtree: true }).map((item) => (item as CSSTransition).transitionProperty));
  expect(moving).toEqual(["opacity"]);
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByText("Saved", { exact: true })).toHaveCount(0);
});

test("continues after a click on the close button removed the last message under the mouse", async ({ page }) => {
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeHidden();
  await page.mouse.move(0, 0);
  await page.getByRole("button", { name: "Show five messages" }).press("Enter");
  await expect(shown(page)).toHaveText(["Message 1 of 5", "Message 2 of 5"], { timeout: 4000 });
});

test("an action inside is usable by keyboard and returns the focus", async ({ page }) => {
  // The last one before the Toaster.
  const before = page.getByRole("combobox", { name: "Duration" });
  await page.getByRole("button", { name: "Delete file" }).click();
  await expect(page.getByText("No files", { exact: true })).toBeVisible();
  await before.focus();
  await page.keyboard.press("Tab");
  const undo = page.getByRole("button", { name: "Undo" });
  await expect(undo).toBeFocused();
  await expect(undo).toHaveCSS("outline-style", "solid");
  await undo.press("Enter");
  await expect(page.getByText("report.pdf", { exact: true })).toBeVisible();
  await expect(before).toBeFocused();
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
