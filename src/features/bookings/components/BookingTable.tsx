
import type { Booking } from "../types/booking.types";
import BookingStatusBadge from "./BookingStatusBadge";

interface BookingTableProps {
  bookings: Booking[];
  loading?: boolean;
  onView?: (booking: Booking) => void;
}

function formatDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatPrice(amount: number, currency: string): string {
  return `${currency} ${amount.toLocaleString("en-US")}`;
}

function BookingTable({
  bookings,
  loading = false,
  onView,
}: BookingTableProps) {
  if (loading) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative z-10 space-y-4 p-6">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-12 animate-pulse rounded-xl border border-white/50 bg-white/35 dark:border-white/10 dark:bg-white/5"
            />
          ))}
        </div>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 px-6 py-12 text-center shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative z-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-600 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 7h8M8 11h8M8 15h4m-7 6h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2Z"
              />
            </svg>
          </div>

          <h3 className="mt-4 text-base font-semibold text-slate-800 dark:text-white">
            No bookings found
          </h3>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Booking requests will appear here when customers submit them.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:shadow-black/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="relative z-10 overflow-x-auto">
        <table className="w-full min-w-225 text-left text-sm">
          <thead className="border-b border-white/60 bg-white/25 text-xs uppercase tracking-wide text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            <tr>
              <th className="px-5 py-4 font-semibold">Reference</th>
              <th className="px-5 py-4 font-semibold">Customer</th>
              <th className="px-5 py-4 font-semibold">Package</th>
              <th className="px-5 py-4 font-semibold">Departure</th>
              <th className="px-5 py-4 font-semibold">Travellers</th>
              <th className="px-5 py-4 font-semibold">Total Price</th>
              <th className="px-5 py-4 font-semibold">Status</th>

              {onView && (
                <th className="px-5 py-4 text-right font-semibold">
                  Action
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-white/50 dark:divide-white/10">
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="transition-colors duration-200 hover:bg-white/35 dark:hover:bg-white/5"
              >
                <td className="whitespace-nowrap px-5 py-4 font-semibold text-blue-700 dark:text-blue-300">
                  {booking.reference}
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-slate-800 dark:text-slate-100">
                    {booking.fullName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {booking.email}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-700 dark:text-slate-300">
                  {booking.packageTitle || "Package unavailable"}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-slate-600 dark:text-slate-300">
                  {formatDate(booking.departureDate)}
                </td>

                <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                  {booking.travellers}
                </td>

                <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800 dark:text-slate-100">
                  {formatPrice(booking.totalPrice, booking.currency)}
                </td>

                <td className="px-5 py-4">
                  <BookingStatusBadge status={booking.status} />
                </td>

                {onView && (
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onView(booking)}
                      className="inline-flex items-center gap-1 rounded-lg border border-blue-400/20 bg-blue-500/5 px-3 py-2 text-xs font-semibold text-blue-700 transition-all duration-200 hover:border-blue-400/30 hover:bg-blue-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300 dark:hover:border-blue-400/40 dark:hover:bg-blue-400/20 dark:focus-visible:ring-offset-slate-900"
                    >
                      View details
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 4h9v9M16 4 4 16"
                        />
                      </svg>
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookingTable;
