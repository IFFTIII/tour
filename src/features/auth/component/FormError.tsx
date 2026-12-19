
interface FormErrorProps {
  message?: string | null;
  title?: string;
}

function FormError({
  message,
  title = "Unable to continue",
}: FormErrorProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="relative flex items-start gap-3 overflow-hidden rounded-xl border border-red-200/70 bg-red-50/45 p-4 shadow-sm shadow-red-900/5 backdrop-blur-xl transition-all duration-300"
    >
      {/* Subtle ambient background */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-400/10 blur-2xl"
        aria-hidden="true"
      />

      {/* Error Icon */}
      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-300/30 bg-red-100/60 text-red-600 shadow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5M12 16h.01" />
        </svg>
      </div>

      {/* Error Message */}
      <div className="relative z-10 min-w-0 flex-1">
        <p className="text-sm font-semibold text-red-800">
          {title}
        </p>

        <p className="mt-1 wrap-break-words text-sm leading-5 text-red-700">
          {message}
        </p>
      </div>
    </div>
  );
}

export default FormError;
