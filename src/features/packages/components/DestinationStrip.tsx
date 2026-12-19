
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
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <div className="h-7 w-56 animate-pulse rounded-lg border border-white/70 bg-white/50 dark:border-white/10 dark:bg-slate-800/70" />
            <div className="mt-3 h-4 w-72 max-w-full animate-pulse rounded-lg border border-white/60 bg-white/35 dark:border-white/10 dark:bg-slate-800/50" />
          </div>

          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-48 w-64 shrink-0 animate-pulse rounded-3xl border border-white/70 bg-white/45 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-800/65 dark:shadow-black/20"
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
        <div className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#78B5C0] sm:text-sm">
            Find Your Next Journey
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
            {title}
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#53616A] dark:text-slate-400 sm:text-base">
            {description}
          </p>
        </div>

        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-3xl border border-white/60 bg-white/25 p-3 pb-4 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl scrollbar-thin dark:border-white/10 dark:bg-slate-900/45 dark:shadow-black/20"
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
                  onSelect(isSelected ? "" : destination.name)
                }
                aria-pressed={isSelected}
                className={`group relative h-48 w-64 shrink-0 snap-start overflow-hidden rounded-2xl border text-left shadow-lg shadow-[#14243D]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#14243D]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 focus-visible:ring-offset-white/70 dark:focus-visible:ring-offset-slate-950 motion-reduce:transform-none ${
                  isSelected
                    ? "border-[#78B5C0] ring-2 ring-[#367F91]/70 ring-offset-2 dark:border-[#78B5C0] dark:ring-[#78B5C0]/70"
                    : "border-white/70 hover:border-white dark:border-white/15 dark:hover:border-white/30"
                }`}
              >
                <div className="absolute inset-0 bg-linear-to-br from-[#14243D] via-[#263F59] to-[#367F91]" />

                {destination.imageUrl && (
                  <img
                    src={destination.imageUrl}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                  />
                )}

                <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/95 via-[#14243D]/30 to-[#14243D]/5 transition-colors duration-300 group-hover:from-[#14243D]/95" />

                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/15" />

                {isSelected && (
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-[#367F91]/90 text-white shadow-lg backdrop-blur-xl">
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

                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block text-lg font-bold text-white drop-shadow-md">
                    {destination.name}
                  </span>

                  {destination.packageCount !== undefined && (
                    <span className="mt-1 block text-xs font-medium text-white/85">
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
