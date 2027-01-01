"use client";

import { createContext, type KeyboardEvent, type MouseEvent, useContext, useId, useState } from "react";
import { moveFocus } from "../../utils/move-focus.ts";
import type { TabListProps, TabPanelProps, TabProps, TabsProps } from "./tabs.types.ts";

// The focus ring sits inside, so that the scrolling list cannot cut it off.
const focusRing =
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:-outline-offset-(--astra-focus-ring-width) astra:focus-visible:outline-focus-ring";

const list = "astra:relative astra:flex astra:overflow-x-auto astra:border-b astra:border-content-border";

// Every tab has a line, and all of them are at the selected tab, so they slide there together. Only the selected tab shows
// its line, in its own text color. The second values are for a tab that `className` makes `relative`.
const line =
  "astra:aria-selected:[anchor-name:--astra-tab] astra:not-aria-selected:after:invisible " +
  "astra:after:absolute astra:after:border-b-2 " +
  "astra:after:bottom-[anchor(--astra-tab_bottom,-2px)] astra:after:left-[anchor(--astra-tab_left,0px)] astra:after:w-[anchor-size(--astra-tab_width,100%)] " +
  "astra:motion-safe:after:transition-[left,width] astra:motion-safe:after:duration-(--astra-tab-duration)";

// The border keeps the place for the line, and is the line in browsers without anchors. High contrast mode also shows
// transparent borders, so without a system color of its own every tab would look selected.
const tab =
  "astra:shrink-0 astra:cursor-pointer astra:border-b-2 astra:border-transparent astra:px-control-x-lg astra:py-control-y-lg " +
  "astra:text-control astra:leading-control astra:font-control astra:text-content-muted astra:transition-colors " +
  "astra:hover:text-content-text astra:aria-selected:text-primary-text astra:not-supports-[anchor-name:--a]:aria-selected:border-current " +
  "astra:disabled:pointer-events-none astra:disabled:opacity-(--astra-disabled-opacity) " +
  `astra:forced-colors:border-[Canvas] ${line} ${focusRing}`;

const panel = `astra:py-control-y-lg ${focusRing}`;

const TabsContext = createContext<{ id: string; selected: string; select: (value: string) => void } | null>(null);

/** State and IDs for the tab or panel with this value. Values can contain spaces, IDs cannot. */
function useTab(value: string) {
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error("Tab and TabPanel must be inside of Tabs.");
  const name = encodeURIComponent(value);
  return {
    isSelected: tabs.selected === value,
    select: () => tabs.select(value),
    tabId: `${tabs.id}-tab-${name}`,
    panelId: `${tabs.id}-panel-${name}`,
  };
}

export function Tabs({ value, defaultValue, onValueChange, ...props }: TabsProps) {
  const id = useId();
  const [ownValue, setOwnValue] = useState(defaultValue ?? "");
  const selected = value ?? ownValue;

  function select(next: string) {
    if (next === selected) return;
    setOwnValue(next);
    onValueChange?.(next);
  }

  return (
    <TabsContext value={{ id, selected, select }}>
      <div {...props} />
    </TabsContext>
  );
}

export function TabList({ onKeyDown, className, ...props }: TabListProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    const tabs = event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]:not(:disabled)");
    moveFocus(event, [...tabs])?.click();
  }

  return (
    <div role="tablist" {...props} onKeyDown={handleKeyDown} className={className ? `${list} ${className}` : list} />
  );
}

export function Tab({ value, disabled, onClick, className, ...props }: TabProps) {
  const { isSelected, select, tabId, panelId } = useTab(value);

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
      className={className ? `${tab} ${className}` : tab}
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
