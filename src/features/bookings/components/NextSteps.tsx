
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
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="relative z-10">
        <h2 className="mb-5 text-lg font-semibold text-slate-900">
          What happens next?
        </h2>

        <ol className="space-y-4">
          {steps.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-xl border border-white/50 bg-white/20 p-3 transition-colors duration-200 hover:bg-white/35"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-sm font-semibold text-blue-700">
                {index + 1}
              </span>

              <p className="pt-1 text-sm leading-6 text-slate-600">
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
