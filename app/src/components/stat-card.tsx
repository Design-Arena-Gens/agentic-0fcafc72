import clsx from "clsx";
import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  trend?: {
    label: string;
    direction: "up" | "down";
  };
  icon?: ReactNode;
  accent?: string;
}

export function StatCard({ title, value, trend, icon, accent = "from-primary-500/20 to-primary-500/0" }: StatCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-900/70 p-5">
      <div className={clsx("pointer-events-none absolute inset-0 bg-gradient-to-br", accent)} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-300">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
          {trend ? (
            <p
              className={clsx(
                "mt-2 flex items-center gap-1 text-xs font-semibold",
                trend.direction === "up" ? "text-emerald-400" : "text-rose-400"
              )}
            >
              <span aria-hidden>{trend.direction === "up" ? "▲" : "▼"}</span>
              {trend.label}
            </p>
          ) : null}
        </div>
        {icon ? <div className="text-3xl text-primary-400/90">{icon}</div> : null}
      </div>
    </div>
  );
}
