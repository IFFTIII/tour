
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
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Recent Bookings
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest customer booking requests
          </p>
        </div>

        {onViewAll && (
          <Button variant="outline" size="sm" onClick={onViewAll}>
            View All
          </Button>
        )}
      </div>

      {loading ? (
        <div className="space-y-4 p-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex animate-pulse gap-4">
              <div className="h-10 w-10 rounded-full bg-slate-200" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/3 rounded bg-slate-200" />
                <div className="h-3 w-2/3 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      ) : recentBookings.length === 0 ? (
        <div className="p-10 text-center">
          <p className="font-medium text-slate-700">
            No bookings yet
          </p>
          <p className="mt-1 text-sm text-slate-500">
            New booking requests will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-175 text-left">
            <thead className="bg-slate-50">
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
                    className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recentBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onViewBooking?.(booking.id)}
                      disabled={!onViewBooking}
                      className="text-sm font-semibold text-blue-600 hover:text-blue-800 disabled:cursor-default"
                    >
                      {booking.reference}
                    </button>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {booking.fullName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {booking.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-700">
                    {booking.packageTitle}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {formatDate(booking.createdAt)}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-800">
                    {formatCurrency(
                      booking.totalPrice,
                      booking.currency
                    )}
                  </td>

                  <td className="px-5 py-4">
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
