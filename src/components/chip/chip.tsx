import { useId } from "react";
import { textColors } from "../../utils/text-colors.ts";
import type { ChipProps } from "./chip.types.ts";

const base =
  "astra:inline-flex astra:items-center astra:gap-control-gap astra:border astra:leading-control astra:font-control " +
  "astra:[&_svg]:size-control-icon astra:[&_svg]:shrink-0";

const filled = {
  primary: "astra:bg-primary astra:text-primary-contrast",
  secondary: "astra:bg-secondary astra:text-secondary-contrast",
  success: "astra:bg-success astra:text-success-contrast",
  info: "astra:bg-info astra:text-info-contrast",
  warn: "astra:bg-warning astra:text-warning-contrast",
  danger: "astra:bg-danger astra:text-danger-contrast",
  contrast: "astra:bg-contrast astra:text-contrast-contrast",
};

const sizes = {
  small: "astra:px-control-x-sm astra:py-control-y-sm astra:text-control-sm",
  normal: "astra:px-control-x astra:py-control-y-sm astra:text-control",
  large: "astra:px-control-x-lg astra:py-control-y astra:text-control-lg",
};

// Reaches over the padding to the edge of the chip, so that it is easier to hit.
const remove =
  "astra:-ms-control-gap astra:flex astra:shrink-0 astra:cursor-pointer astra:items-center astra:justify-center " +
  "astra:rounded-[inherit] astra:transition-colors astra:hover:bg-current/10 astra:active:bg-current/20 " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring";

const removeSizes = {
  small: "astra:-my-control-y-sm astra:-me-control-x-sm astra:size-[calc(1lh+2*var(--astra-control-y-sm))]",
  normal: "astra:-my-control-y-sm astra:-me-control-x astra:size-[calc(1lh+2*var(--astra-control-y-sm))]",
  large: "astra:-my-control-y astra:-me-control-x-lg astra:size-[calc(1lh+2*var(--astra-control-y))]",
};

export function Chip({
  children,
  variant,
  severity,
  size,
  rounded,
  onRemove,
  removeLabel = "Remove",
  className,
  ...props
}: ChipProps) {
  const id = useId();
  const color = severity ?? "primary";
  const scale = size ?? "normal";

  const classes = [
    base,
    variant ? `astra:border-current/50 ${textColors[color]}` : `astra:border-transparent ${filled[color]}`,
    sizes[scale],
    rounded ? "astra:rounded-pill" : "astra:rounded-control",
    className,
  ];

  return (
    <span {...props} className={classes.filter(Boolean).join(" ")}>
      <span id={`${id}text`} className="astra:contents">
        {children}
      </span>
      {onRemove && (
        <button
          type="button"
          id={`${id}remove`}
          aria-label={removeLabel}
          aria-labelledby={`${id}remove ${id}text`}
          onClick={() => onRemove()}
          className={`${remove} ${removeSizes[scale]}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  );
}
