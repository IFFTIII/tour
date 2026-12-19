
interface NextStepsProps {
  steps?: string[];
}

function NextSteps({
  steps = [
    "Our team will review your booking request.",
    "You will receive confirmation by email or phone.",
    "Our team will assist you with the next travel arrangements.",
  ],
}: NextStepsProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/75 dark:hover:shadow-black/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="relative z-10">
        <h2 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
          What happens next?
        </h2>

        <ol className="space-y-4">
          {steps.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-xl border border-white/50 bg-white/20 p-3 transition-colors duration-200 hover:bg-white/35 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-sm font-semibold text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300">
                {index + 1}
              </span>

              <p className="pt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default NextSteps;
