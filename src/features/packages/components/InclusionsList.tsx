
interface InclusionsListProps {
  items: string[];
  title?: string;
}

function InclusionsList({
  items,
  title = "What's Included",
}: InclusionsListProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-green-400/10 blur-3xl" />

      <div className="relative z-10">
        <h2 className="text-lg font-bold text-slate-900">
          {title}
        </h2>

        {items.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-white/70 bg-white/25 px-4 py-6 text-center">
            <p className="text-sm text-slate-500">
              Inclusion details have not been provided yet.
            </p>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {items.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex items-start gap-3 rounded-xl border border-white/50 bg-white/20 p-3 text-sm leading-6 text-slate-700 transition-colors duration-200 hover:bg-white/40"
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-green-400/20 bg-green-400/10 text-xs font-bold text-green-700"
                  aria-hidden="true"
                >
                  ✓
                </span>

                <span className="min-w-0 break-words">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default InclusionsList;
