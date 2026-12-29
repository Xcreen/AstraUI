import type { CardProps } from "./card.types.ts";

const base =
  "astra:flex astra:flex-col astra:gap-content-gap astra:rounded-content astra:border astra:border-content-border astra:bg-content " +
  "astra:p-content-padding astra:text-body astra:text-content-text";

export function Card({ title, headingLevel = 2, actions, className, children, ...props }: CardProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...props} className={className ? `${base} ${className}` : base}>
      {title && <Heading className="astra:text-heading-5">{title}</Heading>}
      {/* Takes the free height, so that the actions of cards in a row line up at the bottom. */}
      {children && <div className="astra:flex-1">{children}</div>}
      {actions && <div className="astra:flex astra:flex-wrap astra:gap-control-gap">{actions}</div>}
    </div>
  );
}
