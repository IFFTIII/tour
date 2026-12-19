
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
      className="relative flex items-start gap-3 overflow-hidden rounded-2xl border border-red-300/40 bg-white/65 p-4 shadow-lg shadow-red-900/5 backdrop-blur-2xl transition-all duration-300 dark:border-red-400/20 dark:bg-red-950/25"
    >
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-400/10 blur-2xl"
        aria-hidden="true"
      />

      {/* Error icon */}
      <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-300/40 bg-red-100/70 text-red-700 shadow-sm dark:border-red-400/20 dark:bg-red-900/30 dark:text-red-300">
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

      {/* Error message */}
      <div className="relative z-10 min-w-0 flex-1">
        <p className="text-sm font-bold text-red-800 dark:text-red-300">
          {title}
        </p>

        <p className="mt-1 wrap-break-words text-sm leading-6 text-red-700 dark:text-red-200/90">
          {message}
        </p>
      </div>
    </div>
  );
}

export default FormError;
