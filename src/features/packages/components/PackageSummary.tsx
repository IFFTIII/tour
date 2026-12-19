
export interface PackageSummaryData {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: number;
  currency: string;
  description: string;
  image?: string;
  category?: string;
  groupSize?: string;
  highlights?: string[];
}

interface PackageSummaryProps {
  package: PackageSummaryData;
  onBook?: () => void;
}

function PackageSummary({
  package: packageData,
  onBook,
}: PackageSummaryProps) {
  const formattedPrice = new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: packageData.currency,
    maximumFractionDigits: 0,
  }).format(packageData.price);

  return (
    <section className="relative space-y-6">
      {packageData.category && (
        <span className="inline-flex items-center rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-4 py-1.5 text-xs font-bold tracking-wide text-[#286777] shadow-sm backdrop-blur-xl dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#A5D5DE]">
          {packageData.category}
        </span>
      )}

      <div>
        <p className="text-sm font-bold tracking-wide text-[#367F91] dark:text-[#78B5C0]">
          {packageData.destination}
        </p>

        <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#14243D] dark:text-slate-100 sm:text-4xl">
          {packageData.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/70 bg-white/55 px-4 py-2.5 text-sm text-[#53616A] shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#172B3C]/75 dark:text-slate-300">
            <span className="font-bold text-[#263F59] dark:text-slate-100">
              Duration:
            </span>
            <span>{packageData.duration}</span>
          </div>

          {packageData.groupSize && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/70 bg-white/55 px-4 py-2.5 text-sm text-[#53616A] shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#172B3C]/75 dark:text-slate-300">
              <span className="font-bold text-[#263F59] dark:text-slate-100">
                Group Size:
              </span>
              <span>{packageData.groupSize}</span>
            </div>
          )}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/60 p-6 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/80 dark:shadow-black/20">
        <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#367F91]/20" />

        <div className="relative">
          <p className="text-sm font-semibold text-[#53616A] dark:text-slate-400">
            Starting from
          </p>

          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
              {formattedPrice}
            </span>

            <span className="text-sm text-[#53616A] dark:text-slate-400">
              per person
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/60 bg-white/35 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#172B3C]/55">
        <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
          About This Tour
        </h2>

        <p className="text-sm leading-7 text-[#53616A] dark:text-slate-300">
          {packageData.description}
        </p>
      </div>

      {packageData.highlights &&
        packageData.highlights.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
              Tour Highlights
            </h2>

            <ul className="space-y-2">
              {packageData.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-white/70 bg-white/45 px-4 py-3 text-sm text-[#53616A] shadow-sm backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/20 hover:bg-white/65 dark:border-white/10 dark:bg-[#172B3C]/65 dark:text-slate-300 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#20394D]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#367F91]/20 bg-[#367F91]/10 text-xs font-bold text-[#286777] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#A5D5DE]">
                    ✓
                  </span>

                  <span className="leading-6">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

      {onBook && (
        <button
          type="button"
          onClick={onBook}
          className="w-full rounded-xl border border-[#367F91]/20 bg-linear-to-r from-[#263F59] to-[#367F91] px-5 py-3.5 font-bold text-white shadow-lg shadow-[#14243D]/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#14243D]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 focus-visible:ring-offset-white active:translate-y-0 dark:focus-visible:ring-offset-[#101F2D]"
        >
          Book This Tour
        </button>
      )}
    </section>
  );
}

export default PackageSummary;
