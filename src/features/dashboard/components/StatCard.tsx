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
    background: "bg-[#263F59]/10",
    icon: "text-[#263F59]",
    border: "border-[#263F59]/20",
  },
  amber: {
    background: "bg-[#A77E5A]/10",
    icon: "text-[#8B684A]",
    border: "border-[#A77E5A]/25",
  },
  green: {
    background: "bg-emerald-500/10",
    icon: "text-emerald-700",
    border: "border-emerald-500/20",
  },
  red: {
    background: "bg-rose-500/10",
    icon: "text-rose-700",
    border: "border-rose-500/20",
  },
  teal: {
    background: "bg-[#367F91]/10",
    icon: "text-[#367F91]",
    border: "border-[#367F91]/25",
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
        border border-white/75
        bg-white/55 p-5
        shadow-lg shadow-[#14243D]/[0.06]
        backdrop-blur-2xl
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-white/90
        hover:bg-white/70
        hover:shadow-xl hover:shadow-[#14243D]/10
      "
    >
      {/* Glass highlight */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-12 -top-12
          h-36 w-36 rounded-full
          bg-[#78B5C0]/15 blur-3xl
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-br from-white/25
          via-transparent to-[#DCE2E3]/10
        "
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-5 text-[#53616A]">
            {title}
          </p>

          <h3 className="mt-3 wrap-break-words text-2xl font-bold tracking-tight text-[#14243D] sm:text-3xl">
            {value}
          </h3>

          {description && (
            <p className="mt-1.5 text-xs leading-5 text-[#53616A]">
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
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 border-t border-[#263F59]/10 pt-3 text-xs">
          <span
            className={`font-bold tabular-nums ${
              trend.positive ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {trend.value > 0 ? "+" : ""}
            {trend.value}%
          </span>

          <span className="text-[#53616A]">
            {trend.label ?? "compared to last month"}
          </span>
        </div>
      )}
    </div>
  );
}

export default StatCard;