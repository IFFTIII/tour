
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
      {/* Category */}
      {packageData.category && (
        <span className="inline-flex items-center rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1.5 text-xs font-semibold text-teal-700 shadow-sm">
          {packageData.category}
        </span>
      )}

      {/* Title and destination */}
      <div>
        <p className="text-sm font-semibold tracking-wide text-blue-600">
          {packageData.destination}
        </p>

        <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {packageData.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/35 px-3 py-2 text-sm text-slate-600 shadow-sm backdrop-blur-xl">
            <span className="font-semibold text-slate-800">Duration:</span>
            <span>{packageData.duration}</span>
          </div>

          {packageData.groupSize && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/35 px-3 py-2 text-sm text-slate-600 shadow-sm backdrop-blur-xl">
              <span className="font-semibold text-slate-800">Group Size:</span>
              <span>{packageData.groupSize}</span>
            </div>
          )}
        </div>
      </div>

      {/* Price */}
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
        <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative">
          <p className="text-sm font-medium text-slate-500">
            Starting from
          </p>

          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {formattedPrice}
            </span>

            <span className="text-sm text-slate-500">
              per person
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          About This Tour
        </h2>

        <p className="text-sm leading-7 text-slate-600">
          {packageData.description}
        </p>
      </div>

      {/* Tour highlights */}
      {packageData.highlights &&
        packageData.highlights.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              Tour Highlights
            </h2>

            <ul className="space-y-2">
              {packageData.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-white/50 bg-white/25 px-3 py-2.5 text-sm text-slate-600 backdrop-blur-xl transition-colors duration-200 hover:bg-white/40"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-teal-400/20 bg-teal-400/10 text-xs font-bold text-teal-700">
                    ✓
                  </span>

                  <span className="leading-6">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

      {/* Booking button */}
      {onBook && (
        <button
          type="button"
          onClick={onBook}
          className="w-full rounded-xl bg-linear-to-r from-blue-600 to-blue-700 px-5 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl hover:shadow-blue-600/25 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:translate-y-0"
        >
          Book This Tour
        </button>
      )}
    </section>
  );
}

export default PackageSummary;
