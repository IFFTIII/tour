
interface LoadingScreenProps {
  title?: string;
  description?: string;
  fullScreen?: boolean;
}

function LoadingScreen({
  title = "Preparing your experience",
  description = "Please wait while we load your travel information.",
  fullScreen = true,
}: LoadingScreenProps) {
  return (
    <main
      className={`
        relative flex items-center justify-center overflow-hidden
        bg-transparent px-5
        ${
          fullScreen
            ? "min-h-screen"
            : "min-h-90 rounded-3xl"
        }
      `}
      role="status"
      aria-live="polite"
    >
      <div
        className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-[#78B5C0]/15 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-16 -right-16 size-64 rounded-full bg-[#367F91]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="tf-glass relative z-10 w-full max-w-md rounded-3xl px-6 py-10 text-center sm:px-10">
        <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-[3px] border-[#DCE2E3]/80" />

          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-[#367F91]" />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-linear-to-br from-[#263F59] to-[#367F91] text-white shadow-lg shadow-[#14243D]/20 backdrop-blur-xl">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-9 w-9"
              aria-hidden="true"
            >
              <path
                d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="2"
                fill="#78B5C0"
              />
            </svg>
          </div>
        </div>

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#367F91]">
          TourFlow
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-[#14243D] sm:text-3xl">
          {title}
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#53616A]">
          {description}
        </p>

        <div className="mx-auto mt-8 h-1.5 w-40 overflow-hidden rounded-full border border-white/60 bg-[#DCE2E3]/80">
          <div className="h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-linear-to-r from-[#263F59] to-[#367F91]" />
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </main>
  );
}

export default LoadingScreen;
