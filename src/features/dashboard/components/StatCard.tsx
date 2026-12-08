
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
  { background: string; icon: string }
> = {
  blue: {
    background: "bg-blue-50",
    icon: "text-blue-600",
  },
  amber: {
    background: "bg-amber-50",
    icon: "text-amber-600",
  },
  green: {
    background: "bg-green-50",
    icon: "text-green-600",
  },
  red: {
    background: "bg-red-50",
    icon: "text-red-600",
  },
  teal: {
    background: "bg-teal-50",
    icon: "text-teal-600",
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
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>

          {description && (
            <p className="mt-1 text-xs text-slate-500">
              {description}
            </p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${styles.background} ${styles.icon}`}
        >
          {icon}
        </div>
      </div>

      {trend && (
        <div className="mt-4 flex items-center gap-2 text-xs">
          <span
            className={`font-semibold ${
              trend.positive
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {trend.value > 0 ? "+" : ""}
            {trend.value}%
          </span>

          <span className="text-slate-500">
            {trend.label ?? "compared to last month"}
          </span>
        </div>
      )}
    </div>
  );
}

export default StatCard;
