import { Input } from "../input/index.ts";
import type { InputGroupProps } from "./input-group.types.ts";

// The focused part moves to the front, otherwise its neighbor covers the focus ring.
const base = "astra:isolate astra:inline-flex astra:max-w-full astra:[&_:focus-visible]:z-1";

// A button brings its own box and fades on its own, so it can stay usable next to a disabled input. Only its border is that of the group.
const addon =
  "astra:flex astra:shrink-0 astra:items-center astra:border astra:border-control-border astra:bg-content-filled astra:leading-control astra:text-content-text " +
  "astra:has-[>button]:border-0 astra:has-[>button]:bg-transparent astra:has-[>button]:p-0 astra:[&>button]:h-full astra:[&>button]:border-control-border " +
  "astra:[:has(>input:disabled)>&:not(:has(>button))]:opacity-(--astra-disabled-opacity) astra:[&>svg]:size-control-icon";

const sizes = {
  small: "astra:px-control-x-sm astra:text-control-sm",
  normal: "astra:px-control-x astra:text-control",
  large: "astra:px-control-x-lg astra:text-control-lg",
};

// The parts share one border, which is that of the input, so that focus and error color go all around it.
const sides = {
  before: "astra:rounded-s-control astra:border-e-0 astra:[&>button]:rounded-e-none astra:[&>button]:border-e-0",
  after: "astra:rounded-e-control astra:border-s-0 astra:[&>button]:rounded-s-none astra:[&>button]:border-s-0",
};

export function InputGroup({ before, after, size, fluid, className, style, ...props }: InputGroupProps) {
  const classes = [
    base,
    before && "astra:[&>input]:rounded-s-none",
    after && "astra:[&>input]:rounded-e-none",
    fluid && "astra:w-full",
    className,
  ];
  const addonClasses = `${addon} ${sizes[size ?? "normal"]}`;

  return (
    // Label finds the input through the attribute, to show its state.
    <div data-input-group className={classes.filter(Boolean).join(" ")} style={style}>
      {before && <span className={`${addonClasses} ${sides.before}`}>{before}</span>}
      <Input {...props} size={size} className="astra:min-w-0 astra:grow" />
      {after && <span className={`${addonClasses} ${sides.after}`}>{after}</span>}
    </div>
  );
}
