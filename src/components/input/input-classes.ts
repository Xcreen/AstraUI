import type { InputProps } from "./input.types.ts";

const base =
  "astra:max-w-full astra:rounded-control astra:border astra:leading-control astra:text-content-text astra:transition-colors " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-0 " +
  "astra:disabled:opacity-(--astra-disabled-opacity)";

// As high as a button of the same size.
const sizes = {
  small: "astra:px-control-x-sm astra:py-control-y-sm astra:text-control-sm",
  normal: "astra:px-control-x astra:py-control-y astra:text-control",
  large: "astra:px-control-x-lg astra:py-control-y-lg astra:text-control-lg",
};

// On the filled background, the muted color would be too light for a placeholder.
const variants = {
  normal: "astra:bg-content astra:placeholder:text-content-muted",
  filled: "astra:bg-content-filled astra:placeholder:text-content-text/80",
};

// Border and focus ring touch and have the same color, so that they look like one frame.
const colors = {
  normal:
    "astra:border-control-border astra:enabled:hover:border-control-border-hover " +
    "astra:enabled:focus-visible:border-focus-ring astra:focus-visible:outline-focus-ring",
  invalid: "astra:border-danger-text astra:focus-visible:outline-danger-text",
};

// Without `invalid`, the browser decides: after an attempt to send the form, or on leaving a field with a mistake.
const userInvalid =
  "astra:user-invalid:border-danger-text astra:enabled:user-invalid:hover:border-danger-text " +
  "astra:enabled:user-invalid:focus-visible:border-danger-text astra:user-invalid:focus-visible:outline-danger-text";

/** Look of a text input, shared by `Input` and `TextArea`. */
export function inputClasses({
  variant,
  size,
  invalid,
  fluid,
  className,
}: Pick<InputProps, "variant" | "size" | "invalid" | "fluid" | "className">) {
  const classes = [
    base,
    sizes[size ?? "normal"],
    variants[variant ?? "normal"],
    colors[invalid ? "invalid" : "normal"],
    invalid === undefined && userInvalid,
    fluid && "astra:w-full",
    className,
  ];

  return classes.filter(Boolean).join(" ");
}
