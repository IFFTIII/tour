
import { type ReactNode } from "react";
import Button from "../ui/Button";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  retry?: () => void;
}

function EmptyState({
  title,
  description,
  action,
  retry,
}: EmptyStateProps) {
  return (
    <section
      className="
        tf-glass relative flex w-full min-w-0 flex-col
        items-center justify-center overflow-hidden
        rounded-3xl border border-white/70
        bg-white/70 px-5 py-12 text-center
        shadow-sm shadow-slate-900/5
        backdrop-blur-2xl
        transition-all duration-300
        hover:bg-white/85
        dark:border-slate-700/70
        dark:bg-slate-900/80
        dark:shadow-black/20
        dark:hover:border-slate-600
        dark:hover:bg-slate-800/90
        sm:px-8
      "
    >
      {/* Ambient background decorations */}
      <div
        className="
          pointer-events-none absolute -right-12 -top-12
          h-36 w-36 rounded-full
          bg-[#78B5C0]/20 blur-3xl
          dark:bg-[#78B5C0]/10
        "
        aria-hidden="true"
      />

      <div
        className="
          pointer-events-none absolute -bottom-12 -left-12
          h-36 w-36 rounded-full
          bg-[#367F91]/10 blur-3xl
          dark:bg-[#367F91]/15
        "
        aria-hidden="true"
      />

      {/* Empty state icon */}
      <div
        className="
          relative z-10 mb-4 flex h-14 w-14
          items-center justify-center rounded-2xl
          border border-white/80 bg-white/80
          text-[#367F91] shadow-sm backdrop-blur-2xl
          dark:border-slate-600/70
          dark:bg-slate-800/90
          dark:text-[#8BCBD5]
        "
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
          <path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21" />
        </svg>
      </div>

      {/* Content */}
      <h2 className="relative z-10 text-lg font-bold text-[#14243D] dark:text-slate-100">
        {title}
      </h2>

      <p className="relative z-10 mt-2 max-w-md text-sm leading-6 text-[#53616A] dark:text-slate-300">
        {description}
      </p>

      {/* Actions */}
      {(action || retry) && (
        <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-3">
          {action}

          {retry && (
            <Button onClick={retry}>
              Try Again
            </Button>
          )}
        </div>
      )}
    </section>
  );
}

export default EmptyState;
