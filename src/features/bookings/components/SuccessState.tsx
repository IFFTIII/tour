
interface SuccessStateProps {
  title?: string;
  description: string;
}

function SuccessState({
  title = "Booking Request Submitted!",
  description,
}: SuccessStateProps) {
  return (
    <section
      className="flex w-full flex-col items-center rounded-2xl border border-green-200 bg-white px-6 py-10 text-center shadow-sm dark:border-green-800/60 dark:bg-slate-900/80 dark:shadow-black/20"
      role="status"
      aria-live="polite"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400">
        <svg
          viewBox="0 0 24 24"
          className="h-9 w-9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            d="m5 12 4.5 4.5L19 7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h1 className="mt-5 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
        {title}
      </h1>

      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </section>
  );
}

export default SuccessState;
