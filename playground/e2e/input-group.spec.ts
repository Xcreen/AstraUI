import { expect, test } from "@playwright/test";

test("the label shows the state of an input in a group", async ({ page }) => {
  await page.goto("/input-group");
  const label = (text: string) => page.locator("label", { hasText: text });

  expect(await label("Budget").evaluate((element) => getComputedStyle(element, "::after").content)).toContain("*");
  await expect(label("Discount")).not.toHaveCSS("opacity", "1");
  const error = await page.getByText("Enter an address.", { exact: true }).evaluate((element) => getComputedStyle(element).color);
  await expect(label("Website")).toHaveCSS("color", error);
  await expect(label("Budget")).not.toHaveCSS("color", error);
});

test("all parts are as high as the input and share its frame", async ({ page }) => {
  await page.goto("/input-group");
  for (const name of ["Small", "Normal", "Large"]) {
    const parts = page.getByRole("textbox", { name, exact: true }).locator("..").locator("> *, button");
    const boxes = await parts.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height));
    expect(boxes).toHaveLength(4);
    expect(new Set(boxes).size).toBe(1);
    const [before, input, , button] = await parts.evaluateAll((elements) =>
      elements.map((element) => getComputedStyle(element).borderTopColor),
    );
    expect([before, button]).toEqual([input, input]);
  }
});

test("Tab goes from the input to its button", async ({ page }) => {
  await page.goto("/input-group");
  await page.getByRole("textbox", { name: "Topic" }).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Add", exact: true }).first()).toBeFocused();
});
