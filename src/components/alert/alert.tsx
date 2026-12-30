import { SeverityIcon } from "../../utils/severity-icon.tsx";
import { textColors } from "../../utils/text-colors.ts";
import type { AlertProps } from "./alert.types.ts";

// Background and border are made from the text color, so that one class changes all three.
const base =
  "astra:flex astra:items-start astra:gap-control-gap astra:rounded-content astra:border astra:border-current/25 astra:bg-current/10 " +
  "astra:px-control-x-lg astra:py-control-y-lg astra:text-body-sm";

export function Alert({ severity, icon, className, children, ...props }: AlertProps) {
  const classes = [base, textColors[severity ?? "primary"], className];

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
    </div>
  );
}
