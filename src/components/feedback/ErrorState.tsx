
import { type ReactNode } from "react";

interface ErrorStateProps {
  title?: string;
  description: string;
  retry?: () => void;
  retryLabel?: string;
  icon?: ReactNode;
}

function ErrorState({
  title = "Something went wrong",
  description,
  retry,
  retryLabel = "Try again",
  icon,
}: ErrorStateProps) {
  return (
    <section
      role="alert"
      className="relative flex w-full min-w-0 flex-col items-center justify-center overflow-hidden rounded-3xl border border-red-300/55 bg-white/65 px-5 py-10 text-center shadow-[0_8px_32px_rgba(127,29,29,0.07)] backdrop-blur-2xl transition-all duration-300 hover:bg-white/75 sm:px-8"
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-red-400/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-300/60 bg-red-100/75 text-red-700 shadow-sm backdrop-blur-xl">
        {icon ?? (
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4m0 4h.01" />
          </svg>
        )}
      </div>

      <h2 className="relative z-10 text-lg font-bold text-[#14243D]">
        {title}
      </h2>

      <p className="relative z-10 mt-2 max-w-md text-sm leading-6 text-[#53616A]">
        {description}
      </p>

      {retry && (
        <button
          type="button"
          onClick={retry}
          className="relative z-10 mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#367F91]/40 bg-linear-to-r from-[#263F59] to-[#367F91] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#14243D]/15 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 active:translate-y-0"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M20 7v5h-5" />
            <path d="M19 12a7 7 0 1 1-2-4.95L20 12" />
          </svg>

          {retryLabel}
        </button>
      )}
    </section>
  );
}

export default ErrorState;
