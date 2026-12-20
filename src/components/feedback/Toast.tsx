
type ToastType =
  | "success"
  | "error"
  | "warning"
  | "info";

interface ToastProps {
  message: string;
  type?: ToastType;
  onClose?: () => void;
}

const toastStyles: Record<ToastType, string> = {
  success:
    "border-green-300/60 bg-green-50/90 text-green-800 shadow-green-900/5 dark:border-green-800/70 dark:bg-green-950/80 dark:text-green-300 dark:shadow-black/20",
  error:
    "border-red-300/60 bg-red-50/90 text-red-800 shadow-red-900/5 dark:border-red-800/70 dark:bg-red-950/80 dark:text-red-300 dark:shadow-black/20",
  warning:
    "border-amber-300/60 bg-amber-50/90 text-amber-800 shadow-amber-900/5 dark:border-amber-800/70 dark:bg-amber-950/80 dark:text-amber-300 dark:shadow-black/20",
  info:
    "border-blue-300/60 bg-blue-50/90 text-blue-800 shadow-blue-900/5 dark:border-blue-800/70 dark:bg-blue-950/80 dark:text-blue-300 dark:shadow-black/20",
};

function ToastIcon({ type }: { type: ToastType }) {
  const commonProps = {
    className: "h-5 w-5 shrink-0",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "success":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.5 2.5L16 9" />
        </svg>
      );

    case "error":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 9 6 6m0-6-6 6" />
        </svg>
      );

    case "warning":
      return (
        <svg {...commonProps}>
          <path d="M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          <path d="M12 9v4m0 3h.01" />
        </svg>
      );

    case "info":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
      );

    default:
      return null;
  }
}

function Toast({
  message,
  type = "info",
  onClose,
}: ToastProps) {
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
      className={`
        relative flex w-full max-w-md items-start gap-3
        overflow-hidden rounded-xl border px-4 py-3
        shadow-lg backdrop-blur-2xl
        transition-all duration-300
        ${toastStyles[type]}
      `}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-white/10 dark:bg-black/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mt-0.5">
        <ToastIcon type={type} />
      </div>

      <p className="relative z-10 flex-1 text-sm font-medium leading-6">
        {message}
      </p>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="
            relative z-10 shrink-0 rounded-lg p-1
            opacity-70 transition-all duration-200
            hover:bg-white/50 hover:opacity-100
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-current
            dark:hover:bg-white/10
          "
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m18 6-12 12M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default Toast;
