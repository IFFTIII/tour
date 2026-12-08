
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
    <section className="space-y-5">
      {/* Category */}
      {packageData.category && (
        <span className="inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
          {packageData.category}
        </span>
      )}

      {/* Title and destination */}
      <div>
        <p className="text-sm font-medium text-blue-600">
          {packageData.destination}
        </p>

        <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-900">
          {packageData.title}
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          Duration: {packageData.duration}
        </p>

        {packageData.groupSize && (
          <p className="mt-2 text-sm text-slate-500">
            Group Size: {packageData.groupSize}
          </p>
        )}
      </div>

      {/* Price */}
      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-sm text-slate-500">Starting from</p>

        <div className="mt-1 flex flex-wrap items-baseline gap-2">
          <span className="text-2xl font-bold text-slate-900">
            {formattedPrice}
          </span>

          <span className="text-sm text-slate-500">
            per person
          </span>
        </div>
      </div>

      {/* Description */}
      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-900">
          About This Tour
        </h2>

        <p className="text-sm leading-7 text-slate-600">
          {packageData.description}
        </p>
      </div>

      {/* Tour highlights */}
      {packageData.highlights &&
        packageData.highlights.length > 0 && (
          <div>
            <h2 className="mb-3 text-lg font-semibold text-slate-900">
              Tour Highlights
            </h2>

            <ul className="space-y-2">
              {packageData.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-slate-600"
                >
                  <span className="mt-1 text-teal-600">✓</span>
                  <span>{highlight}</span>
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
          className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Book This Tour
        </button>
      )}
    </section>
  );
}

export default PackageSummary;
