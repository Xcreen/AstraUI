"use client";

import { useState } from "react";
import { SeverityIcon } from "../../utils/severity-icon.tsx";
import { textColors } from "../../utils/text-colors.ts";
import { Button } from "../button/index.ts";
import type { AlertProps } from "./alert.types.ts";

// The border is made from the text color, so that one class changes both.
const base =
  "astra:flex astra:items-start astra:gap-control-gap astra:rounded-content astra:border astra:border-current/25 " +
  "astra:px-control-x-lg astra:py-control-y-lg astra:text-body-sm";

const backgrounds = {
  primary: "astra:bg-(--astra-primary-soft)",
  secondary: "astra:bg-(--astra-secondary-soft)",
  success: "astra:bg-(--astra-success-soft)",
  info: "astra:bg-(--astra-info-soft)",
  warn: "astra:bg-(--astra-warning-soft)",
  danger: "astra:bg-(--astra-danger-soft)",
  contrast: "astra:bg-(--astra-contrast-soft)",
};

export function Alert({
  severity,
  icon,
  closable,
  onClose,
  closeLabel = "Close",
  className,
  children,
  ...props
}: AlertProps) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  const color = severity ?? "primary";
  const classes = [base, backgrounds[color], textColors[color], className];

  return (
    <div
      role={severity === "warn" || severity === "danger" ? "alert" : "status"}
      {...props}
      className={classes.filter(Boolean).join(" ")}
    >
      {icon !== null && (
        // As high as one line of the text, so that the icon is centered on its first line.
        <span aria-hidden className="astra:shrink-0 astra:[&>svg]:size-[1lh]">
          {icon ?? <SeverityIcon severity={severity} />}
        </span>
      )}
      {/* min-w-0 lets long words break instead of widening the alert. */}
      <div className="astra:min-w-0 astra:flex-1 astra:wrap-break-word">{children}</div>
      {closable && (
        <Button
          variant="text"
          severity="secondary"
          size="small"
          iconOnly
          aria-label={closeLabel}
          onClick={() => {
            setClosed(true);
            onClose?.();
          }}
          // Reaches over the padding, so that an alert with one line does not get higher.
          className="astra:-my-control-y-sm astra:shrink-0"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </Button>
      )}
    </div>
  );
}
