
interface InclusionsListProps {
  items: string[];
  title?: string;
}

function InclusionsList({
  items,
  title = "What's Included",
}: InclusionsListProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 hover:shadow-2xl hover:shadow-[#14243D]/10 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/20 dark:hover:bg-slate-900/65 dark:hover:shadow-black/30 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="relative z-10">
        <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
          {title}
        </h2>

        {items.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#367F91]/30 bg-white/35 px-4 py-6 text-center backdrop-blur-xl dark:border-[#78B5C0]/25 dark:bg-slate-950/30">
            <p className="text-sm text-[#53616A] dark:text-slate-400">
              Inclusion details have not been provided yet.
            </p>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {items.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex items-start gap-3 rounded-xl border border-white/70 bg-white/35 p-3 text-sm leading-6 text-[#263F59] shadow-sm shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/25 hover:bg-white/60 dark:border-white/10 dark:bg-slate-950/30 dark:text-slate-300 dark:shadow-black/10 dark:hover:border-[#78B5C0]/25 dark:hover:bg-slate-950/50"
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#367F91]/20 bg-[#367F91]/10 text-xs font-bold text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#78B5C0]/10 dark:text-[#78B5C0]"
                  aria-hidden="true"
                >
                  ✓
                </span>

                <span className="min-w-0 wrap-break-words">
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
