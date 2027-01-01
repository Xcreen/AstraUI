import { Children, cloneElement, isValidElement } from "react";
import { Button } from "../button/index.ts";
import { rendersButton } from "../button/renders-button.ts";
import type { ButtonGroupProps, ButtonGroupSharedProps } from "./button-group.types.ts";

// The focused button moves to the front, otherwise its neighbor covers the focus ring.
const base =
  "astra:isolate astra:[&>:focus-visible]:z-1 " +
  "astra:[&>:not([popover],dialog)]:relative astra:[&>:not([popover],dialog)]:after:absolute astra:[&>:not([popover],dialog)]:after:border-current/25";

// Only the outer corners and borders stay. A short line in the text color separates two buttons.
// A menu, tooltip or dialog in the group opens above the page, so it does not count as a neighbor.
const orientations = {
  horizontal:
    "astra:[&>:not([popover],dialog)~:not([popover],dialog)]:rounded-s-none astra:[&>:not([popover],dialog)~:not([popover],dialog)]:border-s-0 " +
    "astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:rounded-e-none astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:border-e-0 " +
    "astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:after:inset-y-1/4 astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:after:end-0 astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:after:border-e",
  vertical:
    "astra:flex-col astra:[&>:not([popover],dialog)~:not([popover],dialog)]:rounded-t-none astra:[&>:not([popover],dialog)~:not([popover],dialog)]:border-t-0 " +
    "astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:rounded-b-none astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:border-b-0 " +
    "astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:after:inset-x-control-x astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:after:bottom-0 astra:[&>:not([popover],dialog):has(~:not([popover],dialog))]:after:border-b",
};

export function ButtonGroup({
  variant,
  severity,
  size,
  raised,
  rounded,
  disabled,
  orientation = "horizontal",
  fluid,
  className,
  children,
  ...props
}: ButtonGroupProps) {
  const classes = [
    base,
    orientations[orientation],
    fluid ? "astra:flex astra:w-full astra:[&>*]:flex-1" : "astra:inline-flex",
    className,
  ];

  return (
    <div role="group" {...props} className={classes.filter(Boolean).join(" ")}>
      {/* Cloning instead of context, because context would turn every Button into a Client Component. */}
      {Children.map(children, (child) => {
        if (!isValidElement<ButtonGroupSharedProps & { as?: unknown }>(child) || child.type !== Button) return child;
        const own = child.props;
        return cloneElement(child, {
          variant: own.variant ?? variant,
          severity: own.severity ?? severity,
          size: own.size ?? size,
          raised: own.raised ?? raised,
          rounded: own.rounded ?? rounded,
          disabled: own.disabled ?? (rendersButton(own.as, own) ? disabled : undefined),
        });
      })}
    </div>
  );
}
