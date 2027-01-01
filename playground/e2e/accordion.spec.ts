import { expect, type Page, test } from "@playwright/test";

test("opening a section with the keyboard closes the other one", async ({ page }) => {
  await page.goto("/accordion");
  const shipping = page.getByText("Two to three working days.", { exact: true });
  await expect(shipping).toBeVisible();
  await page.locator("summary", { hasText: "Can I return an item?" }).press("Enter");
  await expect(page.getByText("Yes, within 30 days.", { exact: true })).toBeVisible();
  await expect(shipping).toBeHidden();
});

/** Opens the second section and looks at both in every frame. Chrome does not list these transitions in getAnimations(). */
async function play(page: Page, animation: string) {
  await page.addStyleTag({ content: ":root { --astra-disclosure-duration: 500ms; --astra-spring-duration: 500ms; }" });
  return page.locator(`#${animation}`).evaluate(async (accordion: HTMLElement) => {
    const [first, second] = accordion.querySelectorAll("details");
    const look = () => {
      const { opacity, translate, overflowY } = getComputedStyle(second!, "::details-content");
      return {
        closing: first!.offsetHeight,
        opening: second!.offsetHeight,
        all: accordion.offsetHeight,
        opacity: Number(opacity),
        offset: parseFloat(translate.split(" ")[1] ?? "0"),
        overflow: overflowY,
        // How far the content ends below (or above) the lower edge of its section.
        below: Math.round(
          second!.querySelector("summary + div > div")!.getBoundingClientRect().bottom -
            second!.getBoundingClientRect().bottom,
        ),
      };
    };
    const before = look();
    second!.querySelector("summary")!.click();
    const frames: ReturnType<typeof look>[] = [];
    for (const start = performance.now(); performance.now() - start < 700; ) {
      await new Promise(requestAnimationFrame);
      frames.push(look());
    }
    return { before, frames, after: frames.at(-1)! };
  });
}

const isBetween = (value: number, a: number, b: number) => value > Math.min(a, b) + 5 && value < Math.max(a, b) - 5;

for (const animation of ["fade", "slide", "spring", "reveal"]) {
  test(`with ${animation}, one section grows while the other one shrinks`, async ({ page }) => {
    await page.goto("/accordion");
    const { before, frames, after } = await play(page, animation);
    expect(after.opening).toBeGreaterThan(before.opening + 20);
    expect(after.closing).toBeLessThan(before.closing - 20);
    expect(frames.some(({ opening }) => isBetween(opening, before.opening, after.opening))).toBe(true);
    expect(frames.some(({ closing }) => isBetween(closing, before.closing, after.closing))).toBe(true);
    expect(frames.some(({ opacity }) => opacity > 0.1 && opacity < 0.9)).toBe(["fade", "spring"].includes(animation));
    expect(frames.some(({ offset }) => offset > 0.5)).toBe(animation === "spring");

    // Coming out from under the title, the content ends where its section ends. Otherwise it waits below to be uncovered.
    const isHidden = ({ below }: (typeof frames)[number]) => below > 5;
    expect(frames.some(isHidden)).toBe(animation !== "slide");
    if (animation === "slide") for (const { below } of frames.slice(1)) expect(Math.abs(below)).toBeLessThanOrEqual(2);

    // What is below the accordion stays where it is. Only the overshoot is faster than the other section.
    if (animation !== "spring") for (const { all } of frames) expect(Math.abs(all - before.all)).toBeLessThanOrEqual(2);
    // An open section does not clip what sticks out of it.
    expect(frames[1]!.overflow).toBe("hidden");
    expect(after.overflow).toBe("visible");
  });

  test(`with reduced motion, ${animation} only fades`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/accordion");
    const { frames, after } = await play(page, animation);
    for (const { opening, closing, offset } of frames) {
      expect([opening, closing, offset]).toEqual([after.opening, after.closing, 0]);
    }
    expect(frames.some(({ opacity }) => opacity > 0.1 && opacity < 0.9)).toBe(true);
    expect(after.opacity).toBe(1);
  });
}

test("with none, both sections change at once", async ({ page }) => {
  await page.goto("/accordion");
  const { before, frames, after } = await play(page, "none");
  expect(after.opening).toBeGreaterThan(before.opening + 20);
  for (const frame of frames) expect(frame).toEqual(after);
});

test("wide content scrolls inside a section instead of making it wider", async ({ page }) => {
  await page.goto("/accordion");
  const section = page.locator("#reveal details[open]");
  const width = await section.evaluate((element: HTMLElement) => {
    const content = element.querySelector("p")!;
    content.style.cssText = "overflow-x: auto; white-space: nowrap";
    content.textContent = "wide ".repeat(500);
    return content.offsetWidth - element.offsetWidth;
  });
  expect(width).toBeLessThan(0);
});
