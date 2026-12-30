import type { SkeletonProps } from "./skeleton.types.ts";

const base = "astra:block astra:h-[1lh] astra:animate-pulse astra:bg-content-border astra:motion-reduce:animate-none";

export function Skeleton({ rounded, className, ...props }: SkeletonProps) {
  const classes = [base, rounded ? "astra:rounded-pill" : "astra:rounded-control", className];

  return <span aria-hidden {...props} className={classes.filter(Boolean).join(" ")} />;
}
