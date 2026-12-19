
import { useState } from "react";

interface BookingReferenceProps {
  reference: string;
  label?: string;
}

function BookingReference({
  reference,
  label = "Your Booking Reference",
}: BookingReferenceProps) {
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "copied" | "error"
  >("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-700/70 dark:bg-slate-900/45 dark:shadow-black/20 dark:hover:bg-slate-900/60 dark:hover:shadow-black/30 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl dark:bg-cyan-400/10"
      />

      <div className="relative z-10">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 7h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"
              />
            </svg>
          </span>

          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {label}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/60 bg-white/30 p-4 dark:border-slate-700/70 dark:bg-slate-800/50">
          <p className="min-w-0 break-all text-xl font-bold tracking-wide text-blue-950 dark:text-cyan-200 sm:text-2xl">
            {reference}
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:border-blue-400/30 hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/15 dark:focus-visible:ring-cyan-400 dark:focus-visible:ring-offset-slate-900"
          >
            {copyStatus === "copied" ? (
              <>
                <span aria-hidden="true">✓</span>
                Copied
              </>
            ) : (
              <>
                <span aria-hidden="true">▢</span>
                Copy Reference
              </>
            )}
          </button>
        </div>

        {copyStatus === "error" && (
          <p
            className="mt-3 text-xs text-red-600 dark:text-red-400"
            role="alert"
          >
            Unable to copy automatically. Please select and copy the
            reference.
          </p>
        )}

        <p className="mt-3 text-xs leading-5 text-slate-600 dark:text-slate-400">
          Keep this reference number safe. You can use it when contacting
          our team about your booking.
        </p>
      </div>
    </section>
  );
}

export default BookingReference;
