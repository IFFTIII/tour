export interface Destination {
  id: string;
  name: string;
  imageUrl?: string;
  packageCount?: number;
}

interface DestinationStripProps {
  destinations: Destination[];
  selectedDestination?: string;
  onSelect: (destination: string) => void;
  title?: string;
  description?: string;
  loading?: boolean;
}

function DestinationStrip({
  destinations,
  selectedDestination = "",
  onSelect,
  title = "Explore Destinations",
  description = "Discover beautiful places and plan your next journey.",
  loading = false,
}: DestinationStripProps) {
  if (loading) {
    return (
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <div className="h-7 w-56 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-3 h-4 w-72 max-w-full animate-pulse rounded bg-slate-100" />
          </div>

          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-44 w-64 shrink-0 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (destinations.length === 0) {
    return null;
  }

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-teal-600">
            Find Your Next Journey
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            {description}
          </p>
        </div>

        {/* Destination Cards */}
        <div
          className="
            flex snap-x snap-mandatory gap-4 overflow-x-auto
            pb-4 scrollbar-thin
          "
          aria-label="Available destinations"
        >
          {destinations.map((destination) => {
            const isSelected =
              selectedDestination === destination.name;

            return (
              <button
                key={destination.id}
                type="button"
                onClick={() =>
                  onSelect(
                    isSelected ? "" : destination.name,
                  )
                }
                aria-pressed={isSelected}
                className={`
                  group relative h-44 w-64 shrink-0 snap-start
                  overflow-hidden rounded-2xl border text-left
                  shadow-sm transition-all duration-200
                  hover:-translate-y-1 hover:shadow-lg
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-blue-500 focus-visible:ring-offset-2
                  motion-reduce:transform-none
                  ${
                    isSelected
                      ? "border-blue-600 ring-2 ring-blue-500 ring-offset-2"
                      : "border-slate-200"
                  }
                `}
              >
                {/* Fallback Background */}
                <div className="absolute inset-0 bg-linear-to-br from-blue-950 via-blue-800 to-teal-700" />

                {/* Destination Image */}
                {destination.imageUrl && (
                  <img
                    src={destination.imageUrl}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="
                      absolute inset-0 h-full w-full object-cover
                      transition-transform duration-500
                      group-hover:scale-110
                      motion-reduce:transform-none
                    "
                  />
                )}

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                {/* Selected Indicator */}
                {isSelected && (
                  <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-blue-700 shadow">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                )}

                {/* Destination Information */}
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block text-lg font-bold text-white">
                    {destination.name}
                  </span>

                  {destination.packageCount !== undefined && (
                    <span className="mt-1 block text-xs font-medium text-white/80">
                      {destination.packageCount}{" "}
                      {destination.packageCount === 1
                        ? "Package"
                        : "Packages"}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DestinationStrip;