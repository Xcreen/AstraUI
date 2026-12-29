import { textColors } from "../../utils/text-colors.ts";
import { SpinnerIcon } from "./spinner-icon.tsx";
import type { SpinnerProps } from "./spinner.types.ts";

const base = "astra:relative astra:inline-flex astra:shrink-0 astra:[&>svg]:size-full";

const sizes = {
  small: "astra:size-spinner-sm",
  normal: "astra:size-spinner",
  large: "astra:size-spinner-lg",
};

export function Spinner({ label = "Loading", severity, size, className, ...props }: SpinnerProps) {
  const classes = [base, textColors[severity ?? "primary"], sizes[size ?? "normal"], className];

  return (
    <span role="status" {...props} className={classes.filter(Boolean).join(" ")}>
      <SpinnerIcon />
      {/* Text instead of an aria-label, because a status announces its content and not its name. */}
      <span className="astra:sr-only">{label}</span>
    </span>
  );
}
