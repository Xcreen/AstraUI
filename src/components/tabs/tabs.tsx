"use client";

import { createContext, type KeyboardEvent, type MouseEvent, useContext, useId, useState } from "react";
import { moveFocus } from "../../utils/move-focus.ts";
import type { TabListProps, TabPanelProps, TabProps, TabsProps } from "./tabs.types.ts";

// The focus ring sits inside, so that the scrolling list cannot cut it off.
const focusRing =
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:-outline-offset-(--astra-focus-ring-width) astra:focus-visible:outline-focus-ring";

const list = "astra:relative astra:flex astra:overflow-x-auto";

const lists = {
  line: "astra:border-b astra:border-content-border",
  // Isolated, so that the background of the selected tab can be behind the text, but not behind the list.
  filled: "astra:isolate astra:w-fit astra:rounded-content astra:bg-content-filled astra:p-(--astra-list-padding)",
};

// Every tab has an indicator, and all of them are at the selected tab, so they slide there together. Only the selected tab
// shows its own. The second values are for a tab that `className` makes `relative`.
const indicator =
  "astra:aria-selected:[anchor-name:--astra-tab] astra:not-aria-selected:after:invisible astra:after:absolute " +
  "astra:after:left-[anchor(--astra-tab_left,0px)] astra:after:w-[anchor-size(--astra-tab_width,100%)] " +
  "astra:motion-safe:after:transition-[left,width] astra:motion-safe:after:duration-(--astra-tab-duration)";

const tab =
  "astra:shrink-0 astra:cursor-pointer astra:px-control-x-lg astra:text-control astra:leading-control astra:font-control astra:transition-colors " +
  `astra:disabled:pointer-events-none astra:disabled:opacity-(--astra-disabled-opacity) ${indicator} ${focusRing}`;

const tabs = {
  // The line has the text color. The border keeps the place for it, and is the line in browsers without anchors. High
  // contrast mode also shows transparent borders, so without a system color of its own every tab would look selected.
  line:
    "astra:border-b-2 astra:border-transparent astra:py-control-y-lg astra:text-content-muted " +
    "astra:hover:text-content-text astra:aria-selected:text-primary-text astra:forced-colors:border-[Canvas] " +
    "astra:not-supports-[anchor-name:--a]:aria-selected:border-current " +
    "astra:after:bottom-[anchor(--astra-tab_bottom,-2px)] astra:after:border-b-2",
  // High contrast mode removes the background, but shows the transparent border.
  filled:
    "astra:rounded-control astra:py-control-y astra:text-secondary-text " +
    "astra:hover:text-contrast-text astra:aria-selected:text-contrast-text " +
    "astra:not-supports-[anchor-name:--a]:aria-selected:bg-(--astra-tab-indicator) " +
    "astra:after:top-[anchor(--astra-tab_top,0px)] astra:after:-z-1 astra:after:h-[anchor-size(--astra-tab_height,100%)] " +
    "astra:after:rounded-[inherit] astra:after:border astra:after:border-transparent astra:after:bg-(--astra-tab-indicator) astra:after:shadow-raised",
};

const panel = `astra:py-control-y-lg ${focusRing}`;

const TabsContext = createContext<{
  id: string;
  variant: keyof typeof tabs;
  selected: string;
  select: (value: string) => void;
} | null>(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) throw new Error("TabList, Tab and TabPanel must be inside of Tabs.");
  return context;
}

/** State and IDs for the tab or panel with this value. Values can contain spaces, IDs cannot. */
function useTab(value: string) {
  const { id, variant, selected, select } = useTabs();
  const name = encodeURIComponent(value);
  return {
    variant,
    isSelected: selected === value,
    select: () => select(value),
    tabId: `${id}-tab-${name}`,
    panelId: `${id}-panel-${name}`,
  };
}

export function Tabs({ value, defaultValue, onValueChange, variant, ...props }: TabsProps) {
  const id = useId();
  const [ownValue, setOwnValue] = useState(defaultValue ?? "");
  const selected = value ?? ownValue;

  function select(next: string) {
    if (next === selected) return;
    setOwnValue(next);
    onValueChange?.(next);
  }

  return (
    <TabsContext value={{ id, variant: variant ?? "line", selected, select }}>
      <div {...props} />
    </TabsContext>
  );
}

export function TabList({ onKeyDown, className, ...props }: TabListProps) {
  const { variant } = useTabs();

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    const enabled = event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]:not(:disabled)");
    moveFocus(event, [...enabled])?.click();
  }

  return (
    <div
      role="tablist"
      {...props}
      onKeyDown={handleKeyDown}
      className={[list, lists[variant], className].filter(Boolean).join(" ")}
    />
  );
}

export function Tab({ value, disabled, onClick, className, ...props }: TabProps) {
  const { variant, isSelected, select, tabId, panelId } = useTab(value);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    select();
  }

  return (
    <button
      type="button"
      role="tab"
      {...props}
      id={tabId}
      aria-controls={panelId}
      aria-selected={isSelected}
      // Only the selected tab is in the tab order, the arrow keys reach the others. So it has to stay focusable.
      tabIndex={isSelected ? 0 : -1}
      disabled={disabled && !isSelected}
      onClick={handleClick}
      className={[tab, tabs[variant], className].filter(Boolean).join(" ")}
    />
  );
}

export function TabPanel({ value, className, ...props }: TabPanelProps) {
  const { isSelected, tabId, panelId } = useTab(value);

  return (
    <div
      role="tabpanel"
      // Without anything focusable inside, the keyboard could not reach or scroll the content.
      tabIndex={0}
      {...props}
      id={panelId}
      aria-labelledby={tabId}
      hidden={!isSelected}
      className={className ? `${panel} ${className}` : panel}
    />
  );
}
