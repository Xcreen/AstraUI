import { textColors } from "../../utils/text-colors.ts";
import type { BadgeProps } from "./badge.types.ts";

const base =
  "astra:inline-flex astra:shrink-0 astra:items-center astra:justify-center astra:rounded-pill astra:leading-control astra:font-control";

// The center of the badge is a bit inside the corner, so that it also touches round elements.
const attached =
  "astra:pointer-events-none astra:absolute astra:top-control-y-sm astra:end-control-y-sm astra:translate-x-1/2 astra:-translate-y-1/2 astra:rtl:-translate-x-1/2";

const sizes = {
  small: "astra:text-control-sm",
  normal: "astra:text-control",
  large: "astra:text-control-lg",
};

// At least as wide as high, so that a single digit is in a circle.
const count = "astra:h-[1lh] astra:min-w-[1lh] astra:px-control-y astra:whitespace-nowrap";
// A dot has no text to read, so its color alone must stand out from the page: it uses the text color.
const dot = "astra:size-[0.75em] astra:bg-current";

const colors = {
  primary: "astra:bg-primary astra:text-primary-contrast",
  secondary: "astra:bg-secondary astra:text-secondary-contrast",
  success: "astra:bg-success astra:text-success-contrast",
  info: "astra:bg-info astra:text-info-contrast",
  warn: "astra:bg-warning astra:text-warning-contrast",
  danger: "astra:bg-danger astra:text-danger-contrast",
  contrast: "astra:bg-contrast astra:text-contrast-contrast",
};

export function Badge({ value, children, severity, size, className, ...props }: BadgeProps) {
  const color = severity ?? "primary";
  const isDot = value === undefined || value === null;

  const classes = [
    base,
    sizes[size ?? "normal"],
    isDot ? `${dot} ${textColors[color]}` : `${count} ${colors[color]}`,
    children && attached,
    className,
  ];

  const badge = (
    // Screen readers ignore an aria-label on an element without a role.
    <span role={props["aria-label"] ? "img" : undefined} {...props} className={classes.filter(Boolean).join(" ")}>
      {value}
    </span>
  );

  if (!children) return badge;
  return (
    <span className="astra:relative astra:inline-flex astra:size-fit">
      {children}
      {badge}
    </span>
  );
}
