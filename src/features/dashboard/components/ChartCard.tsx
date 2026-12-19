
import type { ReactNode } from "react";

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

function ChartCard({
  title,
  subtitle,
  children,
  action,
  className = "",
}: ChartCardProps) {
  return (
    <section
      className={`
        relative isolate overflow-hidden rounded-2xl
        border border-white/75 bg-white/55
        shadow-lg shadow-[#14243D]/6
        backdrop-blur-2xl
        transition-all duration-300
        hover:bg-white/65
        hover:shadow-xl hover:shadow-[#14243D]/10
        dark:border-slate-700/70 dark:bg-slate-900/65
        dark:shadow-black/20
        dark:hover:bg-slate-900/80
        dark:hover:shadow-black/30
        ${className}
      `}
    >
      {/* Glass highlights */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-10 -top-10
          h-40 w-40 rounded-full
          bg-[#78B5C0]/15 blur-3xl
          dark:bg-[#78B5C0]/10
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-linear-to-br from-white/20
          via-transparent to-[#DCE2E3]/10
          dark:from-slate-700/20
          dark:via-transparent dark:to-slate-950/20
        "
      />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#263F59]/10 bg-white/20 p-5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-800/40">
        <div className="min-w-0">
          <h2 className="text-base font-bold tracking-tight text-[#14243D] dark:text-slate-100">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-sm text-[#53616A] dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>

        {action && (
          <div className="relative z-10 shrink-0">
            {action}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full p-5">
        {children}
      </div>
    </section>
  );
}

export default ChartCard;
