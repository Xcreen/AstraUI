"use client";

import type { KeyboardEvent, MouseEvent, ToggleEvent } from "react";
import { useTypeahead } from "../../hooks/use-typeahead.ts";
import { moveInList } from "../../utils/move-in-list.ts";
import { Overlay } from "../popover/overlay.tsx";
import type { MenuProps } from "./menu.types.ts";

const base =
  "astra:p-(--astra-list-padding) astra:[&>hr]:my-(--astra-list-padding) astra:[&>hr]:border-content-border";

function itemsOf(menu: HTMLElement) {
  return [...menu.querySelectorAll<HTMLElement>("[role=menuitem]:not(:disabled)")];
}

export function Menu({ onToggle, onKeyDown, onClickCapture, className, ...props }: MenuProps) {
  const find = useTypeahead();

  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    onToggle?.(event);
    if (event.target === event.currentTarget && event.newState === "open") itemsOf(event.currentTarget)[0]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    // Closing puts the focus back on the trigger, and from there Tab goes on to the next element.
    if (event.key === "Tab") return event.currentTarget.hidePopover();

    const items = itemsOf(event.currentTarget);
    const current = items.find((item) => item === document.activeElement);
    const next = moveInList(event.key, items, current) ?? find(event.key, items, current, (item) => item.textContent);
    if (!next) return;
    event.preventDefault();
    next.focus();
  }

  // Before the item's own onClick, so that a dialog it opens returns the focus to the trigger later.
  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    onClickCapture?.(event);
    if ((event.target as Element).closest("[role=menuitem]")) event.currentTarget.hidePopover();
  }

  return (
    <Overlay
      role="menu"
      {...props}
      onToggle={handleToggle}
      onKeyDown={handleKeyDown}
      onClickCapture={handleClickCapture}
      className={className ? `${base} ${className}` : base}
    />
  );
}
