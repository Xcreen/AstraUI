import { textColors } from "../../utils/text-colors.ts";
import type { AlertProps } from "./alert.types.ts";

// Background and border are made from the text color, so that one class changes all three.
const base =
  "astra:flex astra:items-start astra:gap-control-gap astra:rounded-content astra:border astra:border-current/25 astra:bg-current/10 " +
  "astra:px-control-x-lg astra:py-control-y-lg astra:text-body-sm";

const circle = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z";
const info = `${circle}M12 11v5M12 8h.01`;

const icons = {
  primary: info,
  secondary: info,
  success: `${circle}m-4 9 3 3 5-6`,
  info,
  warn: "M12 4 2.5 20h19zM12 10v4M12 17h.01",
  danger: `${circle}M12 8v5M12 16h.01`,
  contrast: info,
};

export function Alert({ severity, icon, className, children, ...props }: AlertProps) {
  const color = severity ?? "primary";
  const classes = [base, textColors[color], className];

  return (
    <div
      role={severity === "warn" || severity === "danger" ? "alert" : "status"}
      {...props}
      className={classes.filter(Boolean).join(" ")}
    >
      {icon !== null && (
        // As high as one line of the text, so that the icon is centered on its first line.
        <span aria-hidden className="astra:shrink-0 astra:[&>svg]:size-[1lh]">
          {icon ?? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d={icons[color]} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      )}
      {/* min-w-0 lets long words break instead of widening the alert. */}
      <div className="astra:min-w-0 astra:flex-1 astra:wrap-break-word">{children}</div>
    </div>
  );
}
