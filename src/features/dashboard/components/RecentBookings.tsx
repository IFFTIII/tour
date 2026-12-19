
import type { Booking } from "../../bookings/types/booking.types";
import BookingStatusBadge from "../../bookings/components/BookingStatusBadge";
import Button from "../../../components/ui/Button";

interface RecentBookingsProps {
  bookings: Booking[];
  loading?: boolean;
  onViewAll?: () => void;
  onViewBooking?: (bookingId: string) => void;
}

function RecentBookings({
  bookings,
  loading = false,
  onViewAll,
  onViewBooking,
}: RecentBookingsProps) {
  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));

  const formatCurrency = (amount: number, currency: string) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section
      className="
        relative isolate overflow-hidden rounded-2xl
        border border-white/75 bg-white/55
        shadow-lg shadow-[#14243D]/6
        backdrop-blur-2xl
        transition-all duration-300
        hover:bg-white/65
        hover:shadow-xl hover:shadow-[#14243D]/10
        dark:border-slate-700/70 dark:bg-slate-900/65
        dark:shadow-black/20
        dark:hover:bg-slate-900/80
        dark:hover:shadow-black/30
      "
    >
      {/* Glass highlight */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-16 -top-16
          h-48 w-48 rounded-full
          bg-[#78B5C0]/15 blur-3xl
          dark:bg-[#78B5C0]/10
        "
      />

      {/* Section Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#263F59]/10 bg-white/20 p-5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-800/40">
        <div>
          <h2 className="text-base font-bold tracking-tight text-[#14243D] dark:text-slate-100">
            Recent Bookings
          </h2>

          <p className="mt-1 text-sm text-[#53616A] dark:text-slate-400">
            Latest customer booking requests
          </p>
        </div>

        {onViewAll && (
          <Button variant="outline" size="sm" onClick={onViewAll}>
            View All
          </Button>
        )}
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="relative z-10 space-y-4 p-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex animate-pulse gap-4"
            >
              <div className="h-10 w-10 shrink-0 rounded-full border border-white/70 bg-[#367F91]/10 backdrop-blur-md dark:border-slate-600/70 dark:bg-[#78B5C0]/15" />

              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/3 rounded bg-[#263F59]/10 dark:bg-slate-500/30" />
                <div className="h-3 w-2/3 rounded bg-[#263F59]/6 dark:bg-slate-500/20" />
              </div>
            </div>
          ))}
        </div>
      ) : recentBookings.length === 0 ? (
        /* Empty State */
        <div className="relative z-10 p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#367F91]/15 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 6h13M8 12h13M8 18h13" />
              <path d="M3 6h.01M3 12h.01M3 18h.01" />
            </svg>
          </div>

          <p className="mt-3 font-semibold text-[#263F59] dark:text-slate-200">
            No bookings yet
          </p>

          <p className="mt-1 text-sm text-[#53616A] dark:text-slate-400">
            New booking requests will appear here.
          </p>
        </div>
      ) : (
        /* Bookings Table */
        <div className="relative z-10 overflow-x-auto">
          <table className="w-full min-w-190 text-left">
            <thead className="bg-[#DCE2E3]/35 dark:bg-slate-800/80">
              <tr>
                {[
                  "Booking Reference",
                  "Customer",
                  "Package",
                  "Date",
                  "Amount",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="
                      whitespace-nowrap px-5 py-3.5
                      text-xs font-bold uppercase tracking-wide
                      text-[#53616A] dark:text-slate-400
                    "
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#263F59]/8 dark:divide-slate-700/70">
              {recentBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="
                    transition-colors duration-200
                    hover:bg-white/55
                    dark:hover:bg-slate-800/60
                  "
                >
                  <td className="whitespace-nowrap px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onViewBooking?.(booking.id)}
                      disabled={!onViewBooking}
                      className="
                        text-sm font-bold text-[#367F91]
                        transition-colors
                        hover:text-[#263F59]
                        focus-visible:outline-none
                        focus-visible:underline
                        disabled:cursor-default
                        dark:text-[#78B5C0]
                        dark:hover:text-white
                      "
                    >
                      {booking.reference}
                    </button>
                  </td>

                  <td className="px-5 py-4">
                    <p className="whitespace-nowrap text-sm font-semibold text-[#263F59] dark:text-slate-200">
                      {booking.fullName}
                    </p>

                    <p className="mt-0.5 whitespace-nowrap text-xs text-[#53616A] dark:text-slate-400">
                      {booking.email}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-[#263F59] dark:text-slate-200">
                    {booking.packageTitle}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-[#53616A] dark:text-slate-400">
                    {formatDate(booking.createdAt)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm font-bold tabular-nums text-[#263F59] dark:text-slate-200">
                    {formatCurrency(
                      booking.totalPrice,
                      booking.currency
                    )}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <BookingStatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentBookings;
