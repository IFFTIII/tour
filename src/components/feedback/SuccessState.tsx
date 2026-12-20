
import { type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

interface SuccessStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

function SuccessState({
  title = "Successfully Completed!",
  description = "Your request has been completed successfully.",
  icon,
  action,
  className = "",
}: SuccessStateProps) {
  return (
    <div
      role="status"
      className={`
        relative flex flex-col items-center justify-center
        overflow-hidden rounded-2xl
        border border-green-200/70
        bg-white/70
        px-6 py-10 text-center
        shadow-lg shadow-green-900/5
        backdrop-blur-2xl
        transition-all duration-300
        hover:bg-white/85 hover:shadow-xl hover:shadow-green-900/10
        dark:border-green-800/60
        dark:bg-slate-900/80
        dark:shadow-black/20
        dark:hover:border-green-700/70
        dark:hover:bg-slate-800/90
        ${className}
      `}
    >
      {/* Subtle success ambient background */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-green-400/10 blur-3xl dark:bg-green-400/15"
        aria-hidden="true"
      />

      <div
        className="
          relative z-10 mb-5 flex h-16 w-16 items-center justify-center
          rounded-full border border-green-300/40
          bg-green-100/70 text-green-700
          shadow-sm backdrop-blur-xl
          dark:border-green-700/50
          dark:bg-green-900/40 dark:text-green-400
        "
        aria-hidden="true"
      >
        {icon || <CheckCircle2 size={36} strokeWidth={2} />}
      </div>

      <h2 className="relative z-10 text-xl font-bold text-slate-900 dark:text-slate-100">
        {title}
      </h2>

      <p className="relative z-10 mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
        {description}
      </p>

      {action && (
        <div className="relative z-10 mt-6 w-full max-w-xs">
          {action}
        </div>
      )}
    </div>
  );
}

export default SuccessState;
