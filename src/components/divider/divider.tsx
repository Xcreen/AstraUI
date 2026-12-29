import type { DividerProps } from "./divider.types.ts";

// The lines before and after the label take color and style from the element, so that className can change them.
const base =
  "astra:flex astra:items-center astra:self-stretch astra:border-content-border astra:text-body-sm astra:text-content-muted " +
  "astra:before:flex-1 astra:before:border-inherit astra:before:[border-style:inherit] " +
  "astra:after:flex-1 astra:after:border-inherit astra:after:[border-style:inherit] astra:empty:after:hidden";

const orientations = {
  horizontal: "astra:before:border-t astra:after:border-t",
  vertical: "astra:flex-col astra:before:border-s astra:after:border-s",
};

export function Divider({ orientation = "horizontal", className, children, ...props }: DividerProps) {
  const hasLabel = children != null && children !== false;
  const classes = [base, orientations[orientation], hasLabel && "astra:gap-control-gap", className];

  return (
    <div
      // Screen readers skip everything inside a separator, so with a label the text itself separates.
      {...(!hasLabel && { role: "separator", "aria-orientation": orientation })}
      {...props}
      className={classes.filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}
