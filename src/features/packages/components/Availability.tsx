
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
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Departure Availability
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Select your preferred departure date.
        </p>
      </div>

      {loading ? (
        <div
          className="mt-5 animate-pulse space-y-3"
          aria-label="Loading departure dates"
        >
          <div className="h-14 rounded-xl bg-slate-100" />
          <div className="h-14 rounded-xl bg-slate-100" />
          <div className="h-14 rounded-xl bg-slate-100" />
        </div>
      ) : departures.length === 0 ? (
        <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
          No departure dates are currently available. Please contact our team
          for upcoming tour schedules.
        </div>
      ) : (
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
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 ${
                  selected
                    ? "border-blue-600 bg-blue-50"
                    : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold text-slate-900">
                    {formatDepartureDate(departure.date)}
                  </span>

                  <span
                    className={`mt-1 block text-xs ${
                      available ? "text-green-700" : "text-red-600"
                    }`}
                  >
                    {available
                      ? `${departure.availableSeats} seats available`
                      : "Fully booked"}
                  </span>
                </span>

                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selected
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-300 bg-white"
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

      {!loading && departures.length > 0 && (
        <button
          type="button"
          disabled={!selectedDeparture || !isAvailable(selectedDeparture)}
          onClick={() => {
            if (selectedDeparture && isAvailable(selectedDeparture)) {
              onBook(selectedDeparture);
            }
          }}
          className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue to Booking
        </button>
      )}

      <p className="mt-3 text-xs leading-5 text-slate-500">
        Seat availability is subject to confirmation when your booking request
        is processed.
      </p>
    </section>
  );
}

export default Availability;
