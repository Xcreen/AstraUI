"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import type { Placement } from "../../types/index.ts";
import type { TooltipProps } from "./tooltip.types.ts";

const SHOW_DELAY = 500;
// Long enough to move the pointer across the gap onto the tooltip.
const HIDE_DELAY = 150;

const base =
  "astra:inset-auto astra:m-(--astra-overlay-gap) astra:max-w-[min(var(--astra-tooltip-width),100dvw-2*var(--astra-overlay-gap))] " +
  "astra:rounded-control astra:bg-contrast astra:px-control-x-sm astra:py-control-y-sm astra:text-control-sm astra:leading-control astra:text-contrast-contrast " +
  // High contrast mode removes the background, and only a border sets the text apart then.
  "astra:border astra:border-transparent astra:[position-try-fallbacks:flip-block,flip-inline]";

const placements: Record<Placement, string> = {
  top: "astra:[position-area:top]",
  bottom: "astra:[position-area:bottom]",
  left: "astra:[position-area:left]",
  right: "astra:[position-area:right]",
};

export function Tooltip({ id, placement = "top", className, ref, ...props }: TooltipProps) {
  const tooltipRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => tooltipRef.current!, []);

  // On the document, so that it does not matter when the trigger appears or whether React replaces it.
  useEffect(() => {
    const tooltip = tooltipRef.current as unknown as HTMLElement & {
      showPopover(options: { source: Element }): void;
    };
    const listeners = new AbortController();
    const options = { signal: listeners.signal, capture: true };
    let timer: ReturnType<typeof setTimeout> | undefined;
    let shownAt: Element | null = null;

    function triggerOf(target: EventTarget | null) {
      return target instanceof Element ? target.closest(`[aria-describedby~="${id}"]`) : null;
    }

    function hide() {
      clearTimeout(timer);
      if (!shownAt) return;
      shownAt = null;
      tooltip.hidePopover();
    }

    function show(trigger: Element) {
      if (trigger === shownAt) return clearTimeout(timer);
      hide();
      shownAt = trigger;
      // The source is what the browser puts the tooltip next to.
      tooltip.showPopover({ source: trigger });
    }

    function pointAt(target: EventTarget | null) {
      clearTimeout(timer);
      const trigger = triggerOf(target);
      if (trigger) {
        if (trigger !== shownAt) timer = setTimeout(() => show(trigger), SHOW_DELAY);
      } else if (!tooltip.contains(target as Node | null) && !shownAt?.matches(":focus-visible")) {
        timer = setTimeout(hide, HIDE_DELAY);
      }
    }

    document.addEventListener(
      "pointerover",
      (event) => {
        // A finger does not hover.
        if (event.pointerType !== "touch") pointAt(event.target);
      },
      options,
    );
    document.addEventListener(
      "pointerout",
      (event) => {
        // The pointer has left the window.
        if (!event.relatedTarget) pointAt(null);
      },
      options,
    );
    document.addEventListener(
      "pointerdown",
      (event) => {
        if (triggerOf(event.target)) hide();
      },
      options,
    );
    document.addEventListener(
      "focusin",
      (event) => {
        const trigger = triggerOf(event.target);
        if (!trigger || !(event.target as Element).matches(":focus-visible")) return;
        clearTimeout(timer);
        // A menu that closes returns the focus before it is gone, and meanwhile the browser shows no other popover.
        timer = setTimeout(() => show(trigger));
      },
      options,
    );
    document.addEventListener(
      "focusout",
      (event) => {
        // Also when it is not shown yet.
        if (triggerOf(event.target)) hide();
      },
      options,
    );
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Escape" || !shownAt) return;
        // Prevented, so that a dialog around it stays open.
        event.preventDefault();
        hide();
      },
      options,
    );

    return () => {
      listeners.abort();
      hide();
    };
  }, [id]);

  return (
    <div
      role="tooltip"
      {...props}
      ref={tooltipRef}
      id={id}
      popover="manual"
      className={[base, placements[placement], className].filter(Boolean).join(" ")}
    />
  );
}
