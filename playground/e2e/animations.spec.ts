import { expect, type Locator, type Page, test } from "@playwright/test";

// So slow that nothing ends on its own during a test.
const slowDown = (page: Page) =>
  page.addStyleTag({
    content: ":root { --astra-dialog-duration: 60s; --astra-overlay-duration: 60s; --astra-spring-duration: 60s; }",
  });

const ownTransitions = (element: Element) =>
  element
    .getAnimations({ subtree: true })
    .filter((item) => item instanceof CSSTransition)
    .filter((item) => (item.effect as KeyframeEffect).target === element);

/** What is moving right now, for example `["::backdrop opacity", "opacity"]`. Ends it, so that the next step can start. */
const play = (locator: Locator) =>
  locator.evaluate(
    (element, source) => {
      const transitions: CSSTransition[] = new Function(`return ${source}`)()(element);
      const names = transitions.map((item) => {
        const { pseudoElement } = item.effect as KeyframeEffect;
        return pseudoElement ? `${pseudoElement} ${item.transitionProperty}` : item.transitionProperty;
      });
      transitions.forEach((item) => item.finish());
      return names.sort();
    },
    ownTransitions.toString(),
  );

const moves = {
  dialog: {
    fade: ["opacity"],
    slide: ["opacity", "translate"],
    spring: ["opacity", "translate"],
    reveal: ["clip-path"],
  },
  drawer: { fade: ["opacity"], slide: ["translate"], reveal: ["clip-path"] },
};

for (const route of ["dialog", "drawer"] as const) {
  test(`a ${route} opens and closes with the chosen animation, together with its backdrop`, async ({ page }) => {
    await page.goto(`/${route}`);
    await slowDown(page);
    const element = page.locator("dialog");

    for (const [name, properties] of Object.entries(moves[route])) {
      const trigger = page.getByRole("button", { name, exact: true });
      await trigger.click();
      expect(await play(element)).toEqual(["::backdrop opacity", ...properties]);
      await page.keyboard.press("Escape");
      await expect(element).toHaveAttribute("inert");
      expect(await play(element)).toEqual(["::backdrop opacity", ...properties]);
      await expect(element).toHaveCount(0);
      await expect(trigger).toBeFocused();
    }

    await page.getByRole("button", { name: "none", exact: true }).click();
    expect(await play(element)).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(element).toHaveCount(0);
  });

  test(`with reduced motion, a ${route} only fades`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${route}`);
    await slowDown(page);
    for (const name of Object.keys(moves[route])) {
      await page.getByRole("button", { name, exact: true }).click();
      expect(await play(page.locator("dialog"))).toEqual(["::backdrop opacity", "opacity"]);
      await page.keyboard.press("Escape");
      await expect(page.locator("dialog")).toHaveAttribute("inert");
      expect(await play(page.locator("dialog"))).toEqual(["::backdrop opacity", "opacity"]);
      await expect(page.locator("dialog")).toHaveCount(0);
    }
  });
}

// Without a duration, React removes both dialogs in the same step.
for (const duration of ["0s", "50ms"]) {
  test(`a dialog and the one inside it close together in ${duration}, and the focus returns`, async ({ page }) => {
    await page.goto("/dialog");
    await page.addStyleTag({ content: `:root { --astra-dialog-duration: ${duration}; }` });
    const trigger = page.getByRole("button", { name: "Write message" });
    await trigger.click();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Discard", exact: true }).click();
    await expect(page.locator("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
}

test("a menu opens and closes with the chosen animation, above the page and in the same place", async ({ page }) => {
  await page.goto("/menu");
  await slowDown(page);
  for (const [name, properties] of Object.entries(moves.dialog)) {
    const trigger = page.getByRole("button", { name, exact: true });
    const menu = page.locator(`#${name}`);
    await trigger.press("Enter");
    expect(await play(menu)).toEqual(properties.toSorted());
    const place = await menu.boundingBox();

    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(menu).toHaveCSS("overlay", "auto");
    const closing = await menu.evaluate((element) => {
      element.getAnimations().forEach((item) => (item.currentTime = 0));
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    });
    expect(closing).toEqual(place);
    expect(await play(menu)).toEqual([...properties, "display", "overlay"].sort());
    await expect(menu).toBeHidden();
  }

  await page.getByRole("button", { name: "none", exact: true }).press("Enter");
  expect(await play(page.locator("#none"))).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(page.locator("#none")).toBeHidden();
});

test("with reduced motion, a menu only fades", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/menu");
  await slowDown(page);
  for (const name of Object.keys(moves.dialog)) {
    await page.getByRole("button", { name, exact: true }).click();
    expect(await play(page.locator(`#${name}`))).toEqual(["opacity"]);
  }
});

test("spring overshoots while opening, but not while closing", async ({ page }) => {
  await page.goto("/menu");
  await slowDown(page);
  const trigger = page.getByRole("button", { name: "spring", exact: true });
  const menu = page.locator("#spring");
  const offsets = () =>
    menu.evaluate((element) => {
      const moving = element.getAnimations();
      return [0, 0.25, 0.5, 0.75].map((progress) => {
        moving.forEach((item) => (item.currentTime = progress * 60_000));
        return parseFloat(getComputedStyle(element).translate.split(" ")[1] ?? "0");
      });
    });

  await trigger.press("Enter");
  // It comes from above, so more than 0 is too far.
  const opening = await offsets();
  expect(opening[0]).toBe(-16);
  expect(Math.max(...opening)).toBeGreaterThan(0.5);
  await play(menu);

  await page.keyboard.press("Escape");
  const closing = await offsets();
  expect(closing).toEqual(closing.toSorted((a, b) => b - a));
  expect(Math.min(...closing)).toBeGreaterThan(-16);
  await expect(menu).toHaveCSS("display", "block");
});

test("a closing menu can no longer be used", async ({ page }) => {
  await page.goto("/menu");
  await slowDown(page);
  await page.getByRole("button", { name: "File" }).click();
  const copy = page.getByRole("menuitem", { name: "Copy" });
  const { x, y } = (await copy.boundingBox())!;
  const hit = () => page.evaluate(([x, y]) => !!document.elementFromPoint(x!, y!)?.closest("[role=menu]"), [x + 5, y + 5]);
  expect(await hit()).toBe(true);
  await copy.click();
  await expect(page.locator("#file-actions")).toHaveCSS("display", "block");
  expect(await hit()).toBe(false);

  await page.getByRole("button", { name: "Actions" }).press("Enter");
  await expect(page.getByRole("menuitem", { name: "Mark as done" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Go to" })).toBeFocused();
});

test("the list of a combo box stays filtered while it closes", async ({ page }) => {
  await page.goto("/combo-box");
  await slowDown(page);
  const field = page.getByRole("combobox", { name: "slide" });
  await field.pressSequentially("fra");
  const popup = page.locator("[popover]:popover-open");
  await expect(popup.getByRole("option")).toHaveText(["France"]);
  const closing = page.locator(`[id="${await popup.getAttribute("id")}"]`);
  await play(popup);
  await popup.getByRole("option").click();
  await expect(field).toHaveValue("France");
  await expect(closing).toHaveCSS("display", "block");
  await expect(closing.locator("[role=option]")).toHaveText(["France"]);

  await field.click();
  await expect(closing.getByRole("option")).toHaveCount(6);
});
