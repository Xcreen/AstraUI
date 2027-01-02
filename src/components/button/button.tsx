import type { ElementType } from "react";
import { textColors } from "../../utils/text-colors.ts";
import { SpinnerIcon } from "../spinner/spinner-icon.tsx";
import type { ButtonProps } from "./button.types.ts";
import { rendersButton } from "./renders-button.ts";

// Tailwind only finds class names that are written out in full, so none of them are put together at runtime.
const base =
  "astra:inline-flex astra:cursor-pointer astra:items-center astra:justify-center astra:gap-control-gap astra:border astra:leading-control astra:font-control astra:transition-colors " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring " +
  "astra:disabled:pointer-events-none astra:disabled:opacity-(--astra-disabled-opacity) " +
  "astra:aria-disabled:pointer-events-none astra:aria-disabled:opacity-(--astra-disabled-opacity) " +
  "astra:[&>svg]:size-control-icon astra:[&>svg]:shrink-0";

const filled = {
  primary:
    "astra:bg-primary-action astra:text-primary-action-contrast astra:hover:bg-primary-action-hover astra:active:bg-primary-action-active",
  // The inset line marks a selection without changing the button's size or covering its focus ring.
  selected:
    "astra:bg-highlight astra:text-highlight-contrast astra:not-forced-colors:inset-shadow-(--astra-highlight-indicator) " +
    "astra:not-forced-colors:hover:bg-highlight-hover astra:not-forced-colors:active:bg-highlight-active " +
    "astra:forced-colors:forced-color-adjust-none astra:forced-colors:bg-[Highlight] " +
    "astra:forced-colors:text-[HighlightText] astra:forced-colors:focus-visible:outline-[Highlight]",
  secondary:
    "astra:bg-secondary astra:text-secondary-contrast astra:hover:bg-secondary-hover astra:active:bg-secondary-active",
  success: "astra:bg-success astra:text-success-contrast astra:hover:bg-success-hover astra:active:bg-success-active",
  info: "astra:bg-info astra:text-info-contrast astra:hover:bg-info-hover astra:active:bg-info-active",
  warn: "astra:bg-warning astra:text-warning-contrast astra:hover:bg-warning-hover astra:active:bg-warning-active",
  danger: "astra:bg-danger astra:text-danger-contrast astra:hover:bg-danger-hover astra:active:bg-danger-active",
  contrast:
    "astra:bg-contrast astra:text-contrast-contrast astra:hover:bg-contrast-hover astra:active:bg-contrast-active",
};

const variants = {
  outlined: "astra:border-current/50 astra:hover:bg-current/10 astra:active:bg-current/20",
  text: "astra:border-transparent astra:hover:bg-current/10 astra:active:bg-current/20",
  link: "astra:border-transparent astra:underline-offset-4 astra:hover:underline",
};

const sizes = {
  small: "astra:py-control-y-sm astra:text-control-sm",
  normal: "astra:py-control-y astra:text-control",
  large: "astra:py-control-y-lg astra:text-control-lg",
};

const paddings = {
  small: "astra:px-control-x-sm",
  normal: "astra:px-control-x",
  large: "astra:px-control-x-lg",
};

// Square, as high as a text button of the same size: one line, padding and border.
const iconOnlySizes = {
  small: "astra:size-[calc(1lh+2*var(--astra-control-y-sm)+2px)]",
  normal: "astra:size-[calc(1lh+2*var(--astra-control-y)+2px)]",
  large: "astra:size-[calc(1lh+2*var(--astra-control-y-lg)+2px)]",
};

function isAriaDisabled(props: object) {
  if (!("aria-disabled" in props)) return false;
  return props["aria-disabled"] === true || props["aria-disabled"] === "true";
}

// ToggleButton and Pagination mark their selections with the same attributes that screen readers use.
function isSelected(props: object) {
  return (
    ("aria-pressed" in props && (props["aria-pressed"] === true || props["aria-pressed"] === "true")) ||
    ("aria-current" in props && props["aria-current"] === "page")
  );
}

export function Button<T extends ElementType = "button">({
  as,
  variant,
  severity,
  size,
  raised,
  rounded,
  iconOnly,
  fluid,
  loading,
  className,
  children,
  ...props
}: ButtonProps<T>) {
  const Component: ElementType = as ?? "button";
  const isButton = rendersButton(as, props);
  const type = "type" in props ? props.type : undefined;
  const blockActivation = loading || (isButton && isAriaDisabled(props));
  const color = severity ?? "primary";
  const fill = !severity && isSelected(props) ? "selected" : color;
  const scale = size ?? "normal";

  const classes = [
    base,
    variant ? `${variants[variant]} ${textColors[color]}` : `astra:border-transparent ${filled[fill]}`,
    sizes[scale],
    iconOnly ? iconOnlySizes[scale] : paddings[scale],
    rounded ? "astra:rounded-pill" : "astra:rounded-control",
    raised && "astra:shadow-raised",
    fluid && "astra:w-full",
    // The spinner comes first and takes the place of the icon.
    loading && "astra:[&>svg:not(:first-child)]:hidden",
    className,
  ];

  return (
    <Component
      {...props}
      // Apply the default after spreading props, even when a caller forwards type={undefined}.
      type={isButton ? (type ?? "button") : type}
      // Keep focus without adding a client-side handler to a Server Component.
      {...(blockActivation && { type: "button", onClick: undefined, onClickCapture: undefined })}
      {...(loading && { "aria-disabled": true, "aria-busy": true })}
      className={classes.filter(Boolean).join(" ")}
    >
      {loading && <SpinnerIcon />}
      {children}
    </Component>
  );
}
