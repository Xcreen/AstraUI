"use client";

import {
  type FocusEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { filledColors } from "../../utils/filled-colors.ts";
import { fade } from "../../utils/open-animations.ts";
import { runningTransitions } from "../../utils/running-transitions.ts";
import { SeverityIcon } from "../../utils/severity-icon.tsx";
import { textColors } from "../../utils/text-colors.ts";
import { dropToast, getQueue, type QueuedToast, removeToast, subscribeToQueue } from "./toast.ts";
import type { ToasterProps } from "./toast.types.ts";
import { useTopDialog } from "./top-dialog.ts";

const maxVisible = 3;
const noToasts: QueuedToast[] = [];

const area =
  "astra:inset-auto astra:flex astra:w-(--astra-toast-width) astra:max-w-[calc(100%-2*var(--astra-toast-inset))] " +
  "astra:overflow-visible astra:bg-transparent";

const positions = {
  "top-left": "astra:top-(--astra-toast-inset) astra:left-(--astra-toast-inset)",
  "top-center": "astra:inset-x-0 astra:top-(--astra-toast-inset) astra:mx-auto",
  "top-right": "astra:top-(--astra-toast-inset) astra:right-(--astra-toast-inset)",
  "bottom-left": "astra:bottom-(--astra-toast-inset) astra:left-(--astra-toast-inset)",
  "bottom-center": "astra:inset-x-0 astra:bottom-(--astra-toast-inset) astra:mx-auto",
  "bottom-right": "astra:right-(--astra-toast-inset) astra:bottom-(--astra-toast-inset)",
};

// The newest message is always the last one in the page and next to the edge of the screen. The others look out on the
// side away from that edge, and there each message holds on to its room.
const edges = {
  top: {
    area: "astra:flex-col-reverse",
    room: "astra:content-end",
    gap: "astra:pt-(--astra-toast-gap)",
    message: "astra:h-full astra:origin-bottom astra:self-end",
  },
  bottom: {
    area: "astra:flex-col",
    room: "astra:content-start",
    gap: "astra:pb-(--astra-toast-gap)",
    message: "astra:origin-top",
  },
};

// The room a message takes up. The message itself may be higher, so it slides in and out while the room grows and
// shrinks. In a stack, each message covers most of the one before it.
const room =
  "astra:grid astra:min-h-(--astra-toast-gap) astra:starting:min-h-0 astra:starting:grid-rows-[minmax(0,0fr)] " +
  "astra:inert:min-h-0 astra:inert:grid-rows-[minmax(0,0fr)] astra:inert:p-0 astra:motion-reduce:inert:hidden " +
  "astra:motion-safe:transition-[grid-template-rows,min-height,padding] astra:motion-safe:duration-(--astra-toast-duration) astra:motion-safe:ease-out";

const message =
  `${fade} astra:relative astra:min-w-0 astra:rounded-content astra:border ` +
  "astra:text-body-sm astra:shadow-raised " +
  "astra:transition-opacity astra:motion-safe:transition-[opacity,scale] astra:duration-[var(--astra-overlay-duration),var(--astra-toast-duration)] astra:ease-out " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring";

const plain = "astra:border-content-border astra:bg-content astra:text-content-text";
// The border keeps messages of the same color apart in the stack.
const filled = "astra:border-current/25";

// As high as a message with one line, so that it never looks out on the other side of the front one.
const behindMessage = "astra:min-h-[calc(1lh+2*var(--astra-toast-y)+2px)]";

const scales = [
  "",
  "astra:scale-[calc(1-var(--astra-toast-shrink))]",
  "astra:scale-[calc(1-2*var(--astra-toast-shrink))]",
  "astra:scale-[calc(1-3*var(--astra-toast-shrink))]",
];

const content =
  "astra:flex astra:items-start astra:gap-control-gap astra:overflow-hidden astra:px-(--astra-toast-x) astra:py-(--astra-toast-y) " +
  "astra:transition-opacity astra:duration-(--astra-overlay-duration)";

const close =
  "astra:absolute astra:-top-control-y astra:-right-control-y astra:flex astra:size-[calc(1lh+var(--astra-control-y-sm)+2px)] astra:cursor-pointer " +
  "astra:items-center astra:justify-center astra:rounded-pill astra:border astra:border-content-border astra:bg-content astra:text-control-sm " +
  "astra:leading-control astra:text-content-muted astra:opacity-0 astra:transition astra:hover:bg-content-hover astra:hover:text-content-text " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring " +
  "astra:[&>svg]:size-control-icon";

const showClose =
  "astra:[:hover>&]:opacity-100 astra:[:focus-within>&]:opacity-100 astra:[@media_(hover:none)]:opacity-100";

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
  position = "bottom-right",
  duration = 5000,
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
  const edge = edges[position.startsWith("top") ? "top" : "bottom"];
  const classes = [area, edge.area, positions[position], className];

  function handleFocus(event: FocusEvent<HTMLElement, HTMLElement>) {
    onFocus?.(event);
    if (event.currentTarget.contains(event.relatedTarget)) return;
    returnFocus.current = event.relatedTarget;
    setFocused(true);
  }

  // A removed element reports no blur, so without this the other messages would stay paused.
  const rescueFocus = useCallback((element: HTMLElement) => {
    if (!element.contains(document.activeElement)) return;
    setFocused(false);
    returnFocus.current?.focus();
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
      className={classes.filter(Boolean).join(" ")}
    >
      {toasts.map((item, index) => (
        <Toast
          key={item.id}
          item={item}
          depth={toasts.slice(index + 1).filter(({ closing }) => !closing).length}
          expanded={hovered || focused}
          edge={edge}
          defaultDuration={duration}
          closeLabel={closeLabel}
          rescueFocus={rescueFocus}
        />
      ))}
    </section>
  );
}

function Toast({
  item: { id, title, description, action, variant, severity, duration, closing = false },
  depth,
  expanded,
  edge,
  defaultDuration,
  closeLabel,
  rescueFocus,
}: {
  item: QueuedToast;
  /** How many messages are in front of it. */
  depth: number;
  /** Shows the messages one above the other instead of as a stack. */
  expanded: boolean;
  edge: (typeof edges)[keyof typeof edges];
  defaultDuration: number;
  closeLabel: string;
  rescueFocus: (element: HTMLElement) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const remaining = useRef(duration ?? defaultDuration);
  const waiting = depth >= maxVisible;
  const paused = expanded || waiting || closing;
  const behind = depth > 0 && !expanded;
  const color = severity ?? "primary";
  const messageColor = variant ? `${filled} ${filledColors[color]}` : plain;
  // In a filled message everything has the text color that is readable on its background.
  const titleColor = variant ? "" : textColors[color];

  useEffect(() => {
    if (paused || remaining.current === Infinity) return;
    const start = Date.now();
    const timer = setTimeout(() => removeToast(id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - start;
    };
  }, [id, paused]);

  useLayoutEffect(() => {
    if (!closing) return;
    rescueFocus(ref.current!);
    const running = runningTransitions(ref.current!);
    if (running.length === 0) return dropToast(id);
    void Promise.allSettled(running.map((item) => item.finished)).then(() => dropToast(id));
  }, [id, closing, rescueFocus]);

  const roomSize = behind
    ? "astra:grid-rows-[minmax(0,0fr)]"
    : `astra:grid-rows-[minmax(0,1fr)] ${depth > 0 ? edge.gap : ""}`;
  const messageSize = behind ? `${behindMessage} ${scales[Math.min(depth, maxVisible)]}` : "astra:min-h-min";

  return (
    <div ref={ref} aria-atomic inert={waiting || closing} className={`${room} ${edge.room} ${roomSize}`}>
      {/* Can be focused, so that a tap opens the stack where there is no mouse. */}
      <div tabIndex={-1} className={`${message} ${messageColor} ${edge.message} ${messageSize}`}>
        <div className={behind ? `${content} astra:h-full astra:opacity-0` : content}>
          <span aria-hidden className={`astra:shrink-0 astra:[&>svg]:size-[1lh] ${titleColor}`}>
            <SeverityIcon severity={severity} />
          </span>
          <div className="astra:min-w-0 astra:flex-1 astra:wrap-break-word">
            <div className={`astra:font-control ${titleColor}`}>{title}</div>
            {description && <div className={variant ? undefined : "astra:text-content-muted"}>{description}</div>}
          </div>
          {action && <div className="astra:shrink-0 astra:self-center">{action}</div>}
        </div>
        <button
          type="button"
          aria-label={closeLabel}
          onClick={() => removeToast(id)}
          className={`${close} ${behind ? "astra:pointer-events-none" : showClose}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
