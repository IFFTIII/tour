
export interface DepartureOption {
  id: string;
  date: string;
  availableSeats: number;
}

interface AvailabilityProps {
  departures: DepartureOption[];
  selectedDepartureId: string;
  onDepartureChange: (departureId: string) => void;
  onBook: (departure: DepartureOption) => void;
  loading?: boolean;
}

function formatDepartureDate(dateString: string): string {
  const [year, month, day] = dateString.split("-").map(Number);

  if (!year || !month || !day) {
    return dateString;
  }

  const date = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function Availability({
  departures,
  selectedDepartureId,
  onDepartureChange,
  onBook,
  loading = false,
}: AvailabilityProps) {
  const selectedDeparture = departures.find(
    (departure) => departure.id === selectedDepartureId
  );

  const isAvailable = (departure: DepartureOption) =>
    departure.availableSeats > 0;

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/70 bg-white/55 p-5 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl transition-all duration-300 hover:border-white/90 hover:bg-white/65 hover:shadow-2xl hover:shadow-[#14243D]/10 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:border-white/20 dark:hover:bg-slate-900/80 dark:hover:shadow-black/30 sm:p-6">
      {/* Decorative glass highlights */}
      <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-40 w-40 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />
      <div className="pointer-events-none absolute -bottom-16 -left-12 -z-10 h-36 w-36 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15" />

      <div className="relative z-10">
        {/* Section heading */}
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-xl">
            Departure Availability
          </h2>

          <p className="mt-1.5 text-sm leading-relaxed text-[#53616A] dark:text-slate-400">
            Select your preferred departure date.
          </p>
        </div>

        {/* Loading state */}
        {loading ? (
          <div
            className="mt-5 animate-pulse space-y-3"
            aria-label="Loading departure dates"
          >
            <div className="h-16 rounded-2xl border border-white/70 bg-white/45 shadow-sm shadow-[#14243D]/5 dark:border-white/10 dark:bg-slate-800/70 dark:shadow-black/10" />
            <div className="h-16 rounded-2xl border border-white/70 bg-white/45 shadow-sm shadow-[#14243D]/5 dark:border-white/10 dark:bg-slate-800/70 dark:shadow-black/10" />
            <div className="h-16 rounded-2xl border border-white/70 bg-white/45 shadow-sm shadow-[#14243D]/5 dark:border-white/10 dark:bg-slate-800/70 dark:shadow-black/10" />
          </div>
        ) : departures.length === 0 ? (
          /* Empty state */
          <div className="mt-5 rounded-2xl border border-white/75 bg-white/45 p-5 shadow-inner shadow-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-slate-800/55 dark:shadow-black/10">
            <p className="text-sm leading-relaxed text-[#53616A] dark:text-slate-300">
              No departure dates are currently available. Please contact our
              team for upcoming tour schedules.
            </p>
          </div>
        ) : (
          /* Departure options */
          <div className="mt-5 space-y-3">
            {departures.map((departure) => {
              const available = isAvailable(departure);
              const selected = selectedDepartureId === departure.id;

              return (
                <button
                  key={departure.id}
                  type="button"
                  disabled={!available}
                  onClick={() => onDepartureChange(departure.id)}
                  aria-pressed={selected}
                  className={`group flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 focus-visible:ring-offset-white/50 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-55 ${
                    selected
                      ? "border-[#367F91]/45 bg-[#367F91]/10 shadow-md shadow-[#367F91]/10 dark:border-[#78B5C0]/50 dark:bg-[#367F91]/20 dark:shadow-[#367F91]/10"
                      : "border-white/75 bg-white/45 hover:border-[#367F91]/35 hover:bg-white/75 hover:shadow-md hover:shadow-[#14243D]/5 dark:border-white/10 dark:bg-slate-800/55 dark:hover:border-[#78B5C0]/35 dark:hover:bg-slate-800/85 dark:hover:shadow-black/20"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[#14243D] dark:text-slate-100">
                      {formatDepartureDate(departure.date)}
                    </span>

                    <span
                      className={`mt-1.5 block text-xs font-medium ${
                        available
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {available
                        ? `${departure.availableSeats} seats available`
                        : "Fully booked"}
                    </span>
                  </span>

                  {/* Selection indicator */}
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      selected
                        ? "border-[#367F91] bg-[#367F91] text-white shadow-md shadow-[#367F91]/20 dark:border-[#78B5C0] dark:bg-[#367F91]"
                        : "border-[#53616A]/30 bg-white/70 text-transparent group-hover:border-[#367F91]/60 dark:border-slate-500 dark:bg-slate-700/80 dark:group-hover:border-[#78B5C0]/60"
                    }`}
                    aria-hidden="true"
                  >
                    {selected && (
                      <span className="text-xs font-bold">✓</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Booking action */}
        {!loading && departures.length > 0 && (
          <button
            type="button"
            disabled={
              !selectedDeparture || !isAvailable(selectedDeparture)
            }
            onClick={() => {
              if (selectedDeparture && isAvailable(selectedDeparture)) {
                onBook(selectedDeparture);
              }
            }}
            className="mt-5 w-full rounded-2xl border border-white/20 bg-linear-to-r from-[#263F59] to-[#367F91] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#14243D]/15 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#14243D] hover:to-[#263F59] hover:shadow-xl hover:shadow-[#14243D]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 focus-visible:ring-offset-white/50 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:shadow-lg"
          >
            Continue to Booking
          </button>
        )}

        {/* Availability note */}
        <p className="mt-4 text-xs leading-5 text-[#53616A] dark:text-slate-400">
          Seat availability is subject to confirmation when your booking
          request is processed.
        </p>
      </div>
    </section>
  );
}

export default Availability;
