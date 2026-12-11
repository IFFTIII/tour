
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
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="space-y-4 p-6">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-12 animate-pulse rounded-lg bg-slate-100"
            />
          ))}
        </div>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
        <h3 className="text-base font-semibold text-slate-800">
          No bookings found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Booking requests will appear here when customers submit them.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-225 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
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

          <tbody className="divide-y divide-slate-100">
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="whitespace-nowrap px-5 py-4 font-medium text-blue-700">
                  {booking.reference}
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-slate-800">
                    {booking.fullName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {booking.email}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-700">
                  {booking.packageTitle || "Package unavailable"}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                  {formatDate(booking.departureDate)}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {booking.travellers}
                </td>

                <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-800">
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
                      className="font-medium text-blue-600 transition-colors hover:text-blue-800"
                    >
                      View details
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
