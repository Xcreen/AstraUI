"use client";

import { type FocusEvent, type RefCallback, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button } from "../button/index.ts";
import { getQueue, type QueuedToast, removeToast, subscribeToQueue } from "./toast.ts";
import type { ToasterProps } from "./toast.types.ts";
import { useTopDialog } from "./top-dialog.ts";

const maxVisible = 3;
const defaultDuration = 5000;
const noToasts: QueuedToast[] = [];

const area =
  "astra:inset-auto astra:right-(--astra-toast-inset) astra:bottom-(--astra-toast-inset) astra:flex astra:w-(--astra-toast-width) astra:max-w-[calc(100%-2*var(--astra-toast-inset))] " +
  "astra:flex-col astra:gap-(--astra-toast-gap) astra:overflow-visible astra:bg-transparent";

const message =
  "astra:flex astra:items-start astra:justify-between astra:gap-(--astra-toast-gap) astra:rounded-content astra:border astra:bg-content astra:p-(--astra-toast-gap) " +
  "astra:text-body-sm astra:text-content-text astra:shadow-raised astra:transition-opacity astra:starting:opacity-0";

const colors = {
  primary: { border: "astra:border-primary-text", title: "astra:text-primary-text" },
  secondary: { border: "astra:border-secondary-text", title: "astra:text-secondary-text" },
  success: { border: "astra:border-success-text", title: "astra:text-success-text" },
  info: { border: "astra:border-info-text", title: "astra:text-info-text" },
  warn: { border: "astra:border-warning-text", title: "astra:text-warning-text" },
  danger: { border: "astra:border-danger-text", title: "astra:text-danger-text" },
  contrast: { border: "astra:border-contrast-text", title: "astra:text-contrast-text" },
};

export function Toaster(props: ToasterProps) {
  const queue = useSyncExternalStore(subscribeToQueue, getQueue, () => noToasts);
  const dialog = useTopDialog();

  return (
    <>
      {/* Stays in the page even when empty: screen readers only announce what is added to an area they already know. */}
      <Area {...props} toasts={dialog ? noToasts : queue} />
      {dialog && createPortal(<Area {...props} toasts={queue} />, dialog)}
    </>
  );
}

// As a popover it is above everything else without a z-index.
function showPopover(element: HTMLElement | null) {
  element?.showPopover();
}

function Area({
  toasts,
  closeLabel = "Close",
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: ToasterProps & { toasts: QueuedToast[] }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const returnFocus = useRef<HTMLElement>(null);

  function handleFocus(event: FocusEvent<HTMLElement, HTMLElement>) {
    onFocus?.(event);
    if (event.currentTarget.contains(event.relatedTarget)) return;
    returnFocus.current = event.relatedTarget;
    setFocused(true);
  }

  // A removed element reports no blur, so without this the other messages would stay paused.
  const rescueFocus = useCallback((element: HTMLDivElement) => {
    return () => {
      if (!element.contains(document.activeElement)) return;
      setFocused(false);
      returnFocus.current?.focus();
    };
  }, []);

  return (
    <section
      aria-label="Notifications"
      aria-live="polite"
      {...props}
      popover="manual"
      ref={showPopover}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        setHovered(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHovered(false);
      }}
      onFocus={handleFocus}
      onBlur={(event) => {
        onBlur?.(event);
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className={className ? `${area} ${className}` : area}
    >
      {toasts.slice(0, maxVisible).map((item) => (
        <Toast key={item.id} item={item} paused={hovered || focused} closeLabel={closeLabel} ref={rescueFocus} />
      ))}
    </section>
  );
}

function Toast({
  item: { id, title, description, severity, duration = defaultDuration },
  paused,
  closeLabel,
  ref,
}: {
  item: QueuedToast;
  paused: boolean;
  closeLabel: string;
  ref: RefCallback<HTMLDivElement>;
}) {
  const remaining = useRef(duration);
  const color = colors[severity ?? "primary"];

  useEffect(() => {
    if (paused || remaining.current === Infinity) return;
    const start = Date.now();
    const timer = setTimeout(() => removeToast(id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - start;
    };
  }, [id, paused]);

  return (
    <div ref={ref} aria-atomic className={`${message} ${color.border}`}>
      <div className="astra:min-w-0 astra:wrap-break-word">
        <div className={`astra:font-control ${color.title}`}>{title}</div>
        {description && <div>{description}</div>}
      </div>
      <Button
        variant="text"
        severity="secondary"
        size="small"
        iconOnly
        aria-label={closeLabel}
        onClick={() => removeToast(id)}
        className="astra:shrink-0"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
          <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
        </svg>
      </Button>
    </div>
  );
}
