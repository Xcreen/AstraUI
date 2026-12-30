import type { ElementType } from "react";
import { textColors } from "../../utils/text-colors.ts";
import { rendersButton } from "../button/renders-button.ts";
import type { MenuItemProps } from "./menu.types.ts";

const base =
  "astra:flex astra:w-full astra:cursor-pointer astra:items-center astra:gap-control-gap astra:rounded-control astra:px-control-x astra:py-control-y astra:text-start " +
  "astra:hover:bg-content-hover " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:-outline-offset-(--astra-focus-ring-width) astra:focus-visible:outline-focus-ring " +
  "astra:disabled:pointer-events-none astra:disabled:opacity-(--astra-disabled-opacity) " +
  "astra:[&>svg]:size-control-icon astra:[&>svg]:shrink-0";

export function MenuItem<T extends ElementType = "button">({ as, severity, className, ...props }: MenuItemProps<T>) {
  const Component: ElementType = as ?? "button";

  return (
    <Component
      type={rendersButton(as, props) ? "button" : undefined}
      role="menuitem"
      // The arrow keys move the focus, Tab leaves the menu.
      tabIndex={-1}
      {...props}
      className={[base, severity && textColors[severity], className].filter(Boolean).join(" ")}
    />
  );
}
