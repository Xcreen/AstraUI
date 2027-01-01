import { Card, Chip, ProgressBar, Skeleton } from "astraui";
import type { ReactNode } from "react";
import { euro, figures } from "./data";

type FiguresProps = { period: keyof typeof figures; loading: boolean; open: number; total: number };

function Figure({ title, value, loading, children }: { title: string; value: string; loading: boolean; children: ReactNode }) {
  return (
    <Card title={title} headingLevel={3} aria-busy={loading}>
      {loading ? (
        <Skeleton className="h-16" />
      ) : (
        <div className="flex h-16 flex-col items-start justify-between">
          <p className="text-heading-3">{value}</p>
          {children}
        </div>
      )}
    </Card>
  );
}

function Change({ percent, period }: { percent: number; period: string }) {
  return (
    <p className="flex items-center gap-2 text-body-sm text-content-muted">
      <Chip size="small" variant="outlined" severity={percent < 0 ? "danger" : "success"}>
        {percent < 0 ? "↓" : "↑"} {Math.abs(percent)}%
      </Chip>
      vs. last {period}
    </p>
  );
}

export function Figures({ period, loading, open, total }: FiguresProps) {
  const { revenue, revenueChange, visitors, visitorsChange, goal } = figures[period];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Figure title="Revenue" value={euro.format(revenue)} loading={loading}>
        <Change percent={revenueChange} period={period} />
      </Figure>
      <Figure title="Visitors" value={visitors.toLocaleString("en")} loading={loading}>
        <Change percent={visitorsChange} period={period} />
      </Figure>
      <Figure title="Open orders" value={String(open)} loading={loading}>
        <p className="text-body-sm text-content-muted">of {total} orders</p>
      </Figure>
      <Figure title="Sales goal" value={`${goal}%`} loading={loading}>
        <ProgressBar value={goal} severity={goal < 50 ? "warn" : "success"} aria-label="Sales goal" className="mb-2 w-full" />
      </Figure>
    </div>
  );
}
