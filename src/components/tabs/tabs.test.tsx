import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Tab, TabList, TabPanel, Tabs, type TabsProps } from "./index.ts";

const values = ["Profile", "Billing", "All devices"];

const tabs = (props: Partial<TabsProps> = {}, disabled?: string) => (
  <Tabs {...({ defaultValue: "Profile", ...props } as TabsProps)}>
    <TabList aria-label="Settings">
      {values.map((value) => (
        <Tab key={value} value={value} disabled={value === disabled}>
          {value}
        </Tab>
      ))}
    </TabList>
    {values.map((value) => (
      <TabPanel key={value} value={value}>
        {value} content
      </TabPanel>
    ))}
  </Tabs>
);

const tab = (name: string) => screen.getByRole<HTMLButtonElement>("tab", { name });
const selected = () => screen.getByRole("tab", { selected: true }).textContent;
const press = (key: string, init = {}) => fireEvent.keyDown(document.activeElement!, { key, ...init });

test("shows the panel of the selected tab and connects both", () => {
  const onValueChange = vi.fn();
  render(tabs({ onValueChange }));

  expect(screen.getByRole("tablist", { name: "Settings" })).toBeTruthy();
  expect(screen.getByRole("tabpanel").textContent).toBe("Profile content");
  fireEvent.click(tab("All devices"));
  const panel = screen.getByRole("tabpanel", { name: "All devices" });
  expect(panel.textContent).toBe("All devices content");
  expect(tab("All devices").getAttribute("aria-controls")).toBe(panel.id);
  expect(panel.id).not.toContain(" ");
  fireEvent.click(tab("All devices"));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("All devices");
});

test("arrow keys, Home and End select the enabled tabs", () => {
  render(tabs({}, "Billing"));
  tab("Profile").focus();

  for (const [key, value] of [
    ["ArrowRight", "All devices"],
    ["ArrowRight", "Profile"],
    ["ArrowLeft", "All devices"],
    ["Home", "Profile"],
    ["End", "All devices"],
  ]) {
    press(key);
    expect(selected()).toBe(value);
    expect(document.activeElement).toBe(tab(value));
  }
  expect(tab("All devices").tabIndex).toBe(0);
  expect(tab("Profile").tabIndex).toBe(-1);
});

test("arrow keys follow the reading direction and leave browser shortcuts alone", () => {
  render(<div dir="rtl" style={{ direction: "rtl" }}>{tabs()}</div>);
  tab("Profile").focus();

  press("ArrowLeft");
  expect(selected()).toBe("Billing");
  press("ArrowLeft", { altKey: true });
  expect(selected()).toBe("Billing");
});

test("leaves the state to the parent when controlled", () => {
  const onValueChange = vi.fn();
  const { rerender } = render(tabs({ value: "Profile", onValueChange }));

  fireEvent.click(tab("Billing"));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("Billing");
  expect(selected()).toBe("Profile");

  rerender(tabs({ value: "Billing", onValueChange }));
  expect(selected()).toBe("Billing");
});

test("a selected tab stays in the tab order when it is disabled", () => {
  render(tabs({}, "Profile"));

  expect(tab("Profile").disabled).toBe(false);
  expect(tab("Profile").tabIndex).toBe(0);
});

test("needs a selected tab, and parts need Tabs around them", () => {
  // @ts-expect-error without a value, the keyboard could not reach any tab
  void (<Tabs />);
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => render(<Tab value="Profile" />)).toThrow("inside of Tabs");
  error.mockRestore();
});

test("passes on native props, refs and className, and its own classes are in the layer that className wins against", async () => {
  const ref = { current: null as HTMLElement | null };
  const setRef = (element: HTMLElement | null) => {
    ref.current = element;
  };
  const { container, unmount } = render(
    <Tabs defaultValue="a" className="mt-1" data-testid="tabs">
      <TabList className="mt-2">
        <Tab value="a" className="mt-3" ref={setRef} />
      </TabList>
      <TabPanel value="a" className="mt-4" />
    </Tabs>,
  );
  expect(ref.current).toBe(screen.getByRole("tab"));
  expect(screen.getByTestId("tabs").className).toBe("mt-1");
  expect(container.querySelectorAll(".mt-2[role=tablist], .mt-3[role=tab], .mt-4[role=tabpanel]")).toHaveLength(3);
  unmount();

  const own = render(
    <>
      {tabs()}
      {tabs({ variant: "filled" })}
    </>,
  );
  await expectOwnClasses([...own.container.querySelectorAll("*")]);
});
