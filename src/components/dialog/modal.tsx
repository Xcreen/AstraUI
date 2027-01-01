"use client";

import {
  type KeyboardEvent,
  type SyntheticEvent,
  useCallback,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button } from "../button/index.ts";
import type { DialogProps } from "./dialog.types.ts";
import { lockScroll } from "./scroll-lock.ts";

const base =
  "astra:border-content-border astra:bg-content astra:p-(--astra-dialog-padding) astra:text-body astra:text-content-text astra:shadow-raised astra:backdrop:bg-backdrop " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-focus-ring";

const transition =
  "astra:transition-[opacity,translate,clip-path] astra:duration-(--astra-dialog-duration) " +
  "astra:backdrop:transition-opacity astra:backdrop:duration-(--astra-dialog-duration) astra:backdrop:starting:opacity-0 astra:inert:backdrop:opacity-0";

/** `look` are the classes of the component itself, `motion` those of its animation, `null` for none. */
type ModalProps = Omit<DialogProps, "animation"> & { look: string; motion: string | null };

/** What Dialog and Drawer share. Stays in the page until the closing animation is over. */
export function Modal(props: ModalProps) {
  const [present, setPresent] = useState(props.open);
  if (props.open && !present) setPresent(true);
  return present && <OpenModal {...props} onClosed={() => setPresent(false)} />;
}

function OpenModal({
  open,
  look,
  motion,
  onOpenChange,
  onClosed,
  title,
  closeLabel = "Close",
  onKeyDown,
  onCancel,
  onClose,
  className,
  children,
  actions,
  ref,
  ...props
}: ModalProps & { onClosed: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(false);
  const titleId = useId();

  useImperativeHandle(ref, () => dialogRef.current!, []);

  const show = useCallback((dialog: HTMLDialogElement) => {
    dialogRef.current = dialog;
    const unlockScroll = lockScroll();
    dialog.showModal();
    setShown(true);

    return () => {
      // React starts with the outer dialog, but the focus cannot return to the page while one inside it is open.
      [...dialog.querySelectorAll("dialog")].reverse().forEach((inner) => inner.close());
      // The browser only returns the focus when the dialog closes before it leaves the page.
      dialog.close();
      unlockScroll();
    };
  }, []);

  useLayoutEffect(() => {
    if (open) return;
    // Only transitions, because an animation from `className` may never end. jsdom has no getAnimations().
    const running = dialogRef.current!.getAnimations?.().filter((item) => item instanceof CSSTransition) ?? [];
    if (running.length === 0) return onClosed();

    let reopened = false;
    void Promise.allSettled(running.map((item) => item.finished)).then(() => {
      if (!reopened) onClosed();
    });
    return () => {
      reopened = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a new onClosed does the same as the old one
  }, [open]);

  function requestClose() {
    // While it closes, the parent has already decided.
    if (open) onOpenChange(false);
  }

  // Left alone, Chrome lets one Escape close this dialog together with one that opened without a click before it.
  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    onKeyDown?.(event);
    if (event.key !== "Escape" || event.defaultPrevented || event.nativeEvent.isComposing) return;
    // An open popover closes first, the browser takes care of that.
    if (event.currentTarget.querySelector(":popover-open:not([popover=manual])")) return;
    event.preventDefault();
    requestClose();
  }

  // Everything else that asks to close: the back gesture, a click outside with closedby="any", Escape without a focus.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    onCancel?.(event);
    // File inputs have a cancel event too, and it bubbles.
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    requestClose();
  }

  function handleClose(event: SyntheticEvent<HTMLDialogElement>) {
    onClose?.(event);
    if (event.target !== event.currentTarget || event.currentTarget.open) return;
    // Closed without asking, for example by a form with method="dialog". Reopen, because only `open` decides.
    event.currentTarget.showModal();
    requestClose();
  }

  const classes = [base, look, motion && transition, motion, className];

  return (
    <dialog
      aria-labelledby={title ? titleId : undefined}
      {...props}
      ref={show}
      // Nothing in it can be used any more while it closes, for example by the second click of a double click.
      inert={!open}
      onKeyDown={handleKeyDown}
      onCancel={handleCancel}
      onClose={handleClose}
      className={classes.filter(Boolean).join(" ")}
    >
      {/* An empty dialog takes the focus itself. The content comes after that, so that autoFocus can move it. */}
      {shown && (
        <>
          <div className="astra:mb-(--astra-dialog-gap) astra:flex astra:items-center astra:justify-between astra:gap-(--astra-dialog-gap)">
            {title && (
              <h2 id={titleId} className="astra:min-w-0 astra:text-heading-4 astra:wrap-break-word">
                {title}
              </h2>
            )}
            <Button
              variant="text"
              severity="secondary"
              iconOnly
              aria-label={closeLabel}
              onClick={requestClose}
              className="astra:ms-auto astra:shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </Button>
          </div>
          {children}
          {actions && (
            <div className="astra:mt-(--astra-dialog-gap) astra:flex astra:flex-wrap astra:justify-end astra:gap-control-gap">
              {actions}
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
