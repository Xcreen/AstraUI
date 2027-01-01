import type { ReactNode } from "react";

/** Text above a list, such as "No results". Always there, because screen readers only read out what changes in it. */
export function ListMessage({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="astra:px-control-x astra:py-control-y astra:text-content-muted astra:empty:hidden"
    >
      {children}
    </div>
  );
}
