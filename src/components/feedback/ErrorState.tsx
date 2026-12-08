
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
      className="flex w-full flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/70 px-5 py-10 text-center"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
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

      <h2 className="text-lg font-semibold text-slate-900">
        {title}
      </h2>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
        {description}
      </p>

      {retry && (
        <button
          type="button"
          onClick={retry}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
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
