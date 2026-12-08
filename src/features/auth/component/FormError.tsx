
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
      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
    >
      {/* Error Icon */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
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
      <div className="min-w-0 flex-1">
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
