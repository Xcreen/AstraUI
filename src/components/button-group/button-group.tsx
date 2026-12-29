import { Children, cloneElement, isValidElement } from "react";
import { Button } from "../button/index.ts";
import { rendersButton } from "../button/renders-button.ts";
import type { ButtonGroupProps, ButtonGroupSharedProps } from "./button-group.types.ts";

// The focused button moves to the front, otherwise its neighbor covers the focus ring.
const base = "astra:isolate astra:[&>:focus-visible]:z-1";

// Only the outer corners stay round. The border between two buttons becomes one line in the text color.
const orientations = {
  horizontal:
    "astra:[&>:not(:first-child)]:rounded-s-none astra:[&>:not(:first-child)]:border-s-0 " +
    "astra:[&>:not(:last-child)]:rounded-e-none astra:[&>:not(:last-child)]:border-e-current/25",
  vertical:
    "astra:flex-col astra:[&>:not(:first-child)]:rounded-t-none astra:[&>:not(:first-child)]:border-t-0 " +
    "astra:[&>:not(:last-child)]:rounded-b-none astra:[&>:not(:last-child)]:border-b-current/25",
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
