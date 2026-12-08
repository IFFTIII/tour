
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
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        What happens next?
      </h2>

      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
              {index + 1}
            </span>

            <p className="pt-1 text-sm text-slate-600">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default NextSteps;
