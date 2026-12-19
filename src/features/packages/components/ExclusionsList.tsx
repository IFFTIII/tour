
interface ExclusionsListProps {
  items: string[];
  title?: string;
}

function ExclusionsList({
  items,
  title = "What's Not Included",
}: ExclusionsListProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/75 bg-white/55 p-5 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl transition-all duration-300 hover:bg-white/65 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/80 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/15 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="relative z-10">
        <h2 className="text-lg font-bold tracking-tight text-[#14243D] dark:text-slate-100">
          {title}
        </h2>

        {items.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-white/75 bg-white/45 p-4 text-sm leading-relaxed text-[#53616A] backdrop-blur-xl dark:border-white/10 dark:bg-slate-800/55 dark:text-slate-400">
            Exclusion details have not been provided yet.
          </p>
        ) : (
          <ul className="mt-5 space-y-3">
            {items.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/40 px-4 py-3 text-sm leading-6 text-[#53616A] shadow-sm shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-200 hover:border-[#78B5C0]/40 hover:bg-white/65 dark:border-white/10 dark:bg-slate-800/50 dark:text-slate-300 dark:shadow-black/10 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-800/80"
              >
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-rose-300/30 bg-rose-50/70 text-sm font-bold text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300"
                  aria-hidden="true"
                >
                  ×
                </span>

                <span className="min-w-0 wrap-break-words">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default ExclusionsList;
