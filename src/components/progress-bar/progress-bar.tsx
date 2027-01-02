import type { ProgressBarProps } from "./progress-bar.types.ts";

// The bar has the text color. Chrome and Safari draw it as ::-webkit-progress-value, Firefox as ::-moz-progress-bar.
const base =
  "astra:block astra:w-full astra:appearance-none astra:overflow-hidden astra:rounded-pill astra:border-none astra:bg-content-border astra:forced-colors:appearance-auto " +
  "astra:[&::-webkit-progress-bar]:bg-transparent " +
  "astra:[&::-webkit-progress-value]:rounded-pill astra:[&::-webkit-progress-value]:bg-current " +
  "astra:[&::-moz-progress-bar]:rounded-pill astra:[&::-moz-progress-bar]:bg-current";

// Without a value, a piece of the bar moves through the background. With reduced motion the whole bar fades instead.
const indeterminate =
  "astra:indeterminate:animate-progress astra:indeterminate:bg-[linear-gradient(currentColor,currentColor)] astra:indeterminate:bg-size-[40%_100%] astra:indeterminate:bg-no-repeat " +
  "astra:indeterminate:[&::-moz-progress-bar]:bg-transparent " +
  "astra:motion-reduce:indeterminate:animate-pulse astra:motion-reduce:indeterminate:bg-size-[100%_100%]";

const sizes = {
  small: "astra:h-(--astra-progress-height-sm)",
  normal: "astra:h-(--astra-progress-height)",
  large: "astra:h-(--astra-progress-height-lg)",
};

const colors = {
  primary: "astra:text-(--astra-primary-bar)",
  secondary: "astra:text-(--astra-secondary-bar)",
  success: "astra:text-(--astra-success-bar)",
  info: "astra:text-(--astra-info-bar)",
  warn: "astra:text-(--astra-warning-bar)",
  danger: "astra:text-(--astra-danger-bar)",
  contrast: "astra:text-(--astra-contrast-bar)",
};

export function ProgressBar({ max = 100, severity, size, className, ...props }: ProgressBarProps) {
  const classes = [base, indeterminate, sizes[size ?? "normal"], colors[severity ?? "primary"], className];

  return <progress max={max} {...props} className={classes.filter(Boolean).join(" ")} />;
}
