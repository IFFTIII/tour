
import type { ReactNode } from "react";

type StatCardColor = "blue" | "amber" | "green" | "red" | "teal";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: ReactNode;
  color?: StatCardColor;
  trend?: {
    value: number;
    label?: string;
    positive?: boolean;
  };
}

const colorStyles: Record<
  StatCardColor,
  { background: string; icon: string; border: string }
> = {
  blue: {
    background: "bg-[#263F59]/10 dark:bg-[#78B5C0]/15",
    icon: "text-[#263F59] dark:text-[#A9D2DB]",
    border: "border-[#263F59]/20 dark:border-[#78B5C0]/25",
  },
  amber: {
    background: "bg-[#A77E5A]/10 dark:bg-amber-400/10",
    icon: "text-[#8B684A] dark:text-amber-300",
    border: "border-[#A77E5A]/25 dark:border-amber-400/20",
  },
  green: {
    background: "bg-emerald-500/10 dark:bg-emerald-400/10",
    icon: "text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-500/20 dark:border-emerald-400/20",
  },
  red: {
    background: "bg-rose-500/10 dark:bg-rose-400/10",
    icon: "text-rose-700 dark:text-rose-300",
    border: "border-rose-500/20 dark:border-rose-400/20",
  },
  teal: {
    background: "bg-[#367F91]/10 dark:bg-[#78B5C0]/15",
    icon: "text-[#367F91] dark:text-[#A9D2DB]",
    border: "border-[#367F91]/25 dark:border-[#78B5C0]/25",
  },
};

function StatCard({
  title,
  value,
  description,
  icon,
  color = "blue",
  trend,
}: StatCardProps) {
  const styles = colorStyles[color];

  return (
    <div
      className="
        group relative isolate overflow-hidden rounded-2xl
        border border-white/75 dark:border-white/10
        bg-white/55 dark:bg-slate-900/65 p-5
        shadow-lg shadow-[#14243D]/6
        dark:shadow-black/20
        backdrop-blur-2xl
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-white/90 dark:hover:border-white/20
        hover:bg-white/70 dark:hover:bg-slate-900/80
        hover:shadow-xl hover:shadow-[#14243D]/10
        dark:hover:shadow-black/30
      "
    >
      {/* Glass highlight */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-12 -top-12
          h-36 w-36 rounded-full
          bg-[#78B5C0]/15 dark:bg-[#78B5C0]/10 blur-3xl
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-linear-to-br from-white/25
          via-transparent to-[#DCE2E3]/10
          dark:from-white/4
          dark:via-transparent dark:to-slate-950/20
        "
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-5 text-[#53616A] dark:text-slate-300">
            {title}
          </p>

          <h3 className="mt-3 wrap-break-words text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
            {value}
          </h3>

          {description && (
            <p className="mt-1.5 text-xs leading-5 text-[#53616A] dark:text-slate-400">
              {description}
            </p>
          )}
        </div>

        <div
          className={`
            flex h-12 w-12 shrink-0 items-center justify-center
            rounded-xl border shadow-sm
            backdrop-blur-xl
            transition-transform duration-300
            group-hover:scale-105
            ${styles.background}
            ${styles.icon}
            ${styles.border}
          `}
        >
          {icon}
        </div>
      </div>

      {trend && (
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 border-t border-[#263F59]/10 dark:border-white/10 pt-3 text-xs">
          <span
            className={`font-bold tabular-nums ${
              trend.positive
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-rose-700 dark:text-rose-400"
            }`}
          >
            {trend.value > 0 ? "+" : ""}
            {trend.value}%
          </span>

          <span className="text-[#53616A] dark:text-slate-400">
            {trend.label ?? "compared to last month"}
          </span>
        </div>
      )}
    </div>
  );
}

export default StatCard;
