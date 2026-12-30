import type { ElementType } from "react";
import type { BreadcrumbItemProps, BreadcrumbProps } from "./breadcrumb.types.ts";

const base = "astra:text-control astra:leading-control";

const list = "astra:flex astra:flex-wrap astra:items-center astra:gap-control-gap";

const separator =
  "astra:size-control-icon astra:shrink-0 astra:text-content-muted astra:rtl:-scale-x-100 astra:[li:first-child>&]:hidden";

const link =
  "astra:rounded-control astra:text-content-muted astra:underline-offset-4 astra:transition-colors astra:hover:text-content-text astra:hover:underline " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring";

const current = "astra:font-control astra:text-content-text";

export function Breadcrumb({ className, children, ...props }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" {...props} className={className ? `${base} ${className}` : base}>
      <ol className={list}>{children}</ol>
    </nav>
  );
}

export function BreadcrumbItem<T extends ElementType = "a">({ as, className, ...props }: BreadcrumbItemProps<T>) {
  const isLink = "href" in props && props.href !== undefined;
  const Component: ElementType = isLink ? (as ?? "a") : "span";
  const own = isLink ? link : current;

  return (
    <li className="astra:flex astra:min-w-0 astra:items-center astra:gap-control-gap">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden className={separator}>
        <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Component
        aria-current={isLink ? undefined : "page"}
        {...props}
        className={className ? `${own} ${className}` : own}
      />
    </li>
  );
}
