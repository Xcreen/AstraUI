"use client";

import { type KeyboardEvent, type SyntheticEvent, useCallback, useId, useImperativeHandle, useRef, useState } from "react";
import { Button } from "../button/index.ts";
import type { DialogProps } from "./dialog.types.ts";
import { lockScroll } from "./scroll-lock.ts";

const base =
  "astra:border-content-border astra:bg-content astra:p-(--astra-dialog-padding) astra:text-body astra:text-content-text astra:shadow-raised astra:backdrop:bg-backdrop " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-focus-ring";

/** What Dialog and Drawer share. `look` are the classes of the component itself. */
export function Modal({ open, ...props }: DialogProps & { look: string }) {
  return open && <OpenModal {...props} />;
}

function OpenModal({
  look,
  onOpenChange,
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
}: Omit<DialogProps, "open"> & { look: string }) {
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
      // The browser only returns the focus when the dialog closes before it leaves the page.
      dialog.close();
      unlockScroll();
    };
  }, []);

  // Left alone, Chrome lets one Escape close this dialog together with one that opened without a click before it.
  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    onKeyDown?.(event);
    if (event.key !== "Escape" || event.defaultPrevented || event.nativeEvent.isComposing) return;
    // An open popover closes first, the browser takes care of that.
    if (event.currentTarget.querySelector(":popover-open:not([popover=manual])")) return;
    event.preventDefault();
    onOpenChange(false);
  }

  // Everything else that asks to close: the back gesture, a click outside with closedby="any", Escape without a focus.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    onCancel?.(event);
    // File inputs have a cancel event too, and it bubbles.
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    onOpenChange(false);
  }

  function handleClose(event: SyntheticEvent<HTMLDialogElement>) {
    onClose?.(event);
    if (event.target !== event.currentTarget || event.currentTarget.open) return;
    // Closed without asking, for example by a form with method="dialog". Reopen, because only `open` decides.
    event.currentTarget.showModal();
    onOpenChange(false);
  }

  return (
    <dialog
      aria-labelledby={title ? titleId : undefined}
      {...props}
      ref={show}
      onKeyDown={handleKeyDown}
      onCancel={handleCancel}
      onClose={handleClose}
      className={[base, look, className].filter(Boolean).join(" ")}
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
              onClick={() => onOpenChange(false)}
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
