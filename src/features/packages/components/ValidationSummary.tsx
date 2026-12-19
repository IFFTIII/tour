
import { useId } from "react";

export interface ValidationIssue {
  field: string;
  message: string;
}

interface ValidationSummaryProps {
  errors: ValidationIssue[];
  title?: string;
}

function ValidationSummary({
  errors,
  title = "Please correct the following errors",
}: ValidationSummaryProps) {
  const headingId = useId();

  if (errors.length === 0) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-labelledby={headingId}
      className="relative isolate overflow-hidden rounded-2xl border border-rose-300/50 bg-white/65 p-4 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-rose-400/25 dark:bg-[#172B3C]/85 dark:shadow-black/20 sm:p-5"
    >
      {/* Glass background decoration */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-rose-300/20 blur-3xl dark:bg-rose-500/10" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-28 w-28 rounded-full bg-[#78B5C0]/10 blur-3xl dark:bg-[#367F91]/10" />

      <div className="relative z-10 flex items-start gap-3">
        {/* Warning icon */}
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-300/50 bg-rose-50/80 text-rose-700 shadow-sm backdrop-blur-xl dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-300"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.3 3.86 2.8 17a2 2 0 0 0 1.74 3h14.92a2 2 0 0 0 1.74-3l-7.46-13.14a2 2 0 0 0-3.44 0Z"
            />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              id={headingId}
              className="text-sm font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-base"
            >
              {title}
            </h3>

            <span className="inline-flex items-center rounded-full border border-rose-300/40 bg-rose-50/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-300">
              {errors.length} {errors.length === 1 ? "Issue" : "Issues"}
            </span>
          </div>

          <p className="mt-1 text-xs leading-5 text-[#53616A] dark:text-slate-400">
            Review the following fields and make the necessary corrections.
          </p>

          <ul className="mt-4 space-y-2">
            {errors.map((error, index) => (
              <li
                key={`${error.field}-${index}`}
                className="flex items-start gap-2.5 rounded-xl border border-white/80 bg-white/55 px-3 py-2.5 shadow-sm backdrop-blur-xl transition-colors hover:bg-white/75 dark:border-white/10 dark:bg-[#20394D]/65 dark:hover:bg-[#29465B]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 dark:bg-rose-400"
                />

                <p className="min-w-0 text-sm leading-6 text-[#53616A] dark:text-slate-300">
                  <span className="font-semibold text-[#263F59] dark:text-slate-100">
                    {error.field}:
                  </span>{" "}
                  {error.message}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ValidationSummary;
