
import type { Booking } from "../schemas/booking.types";
import BookingStatusBadge from "./BookingStatusBadge";

interface BookingDetailsCardProps {
  booking: Booking;
}

function formatDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function BookingDetailsCard({ booking }: BookingDetailsCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Booking reference</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            {booking.reference}
          </h2>
        </div>

        <BookingStatusBadge status={booking.status} />
      </div>

      <div className="my-6 border-t border-slate-100" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Tour package
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {booking.packageTitle}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Departure date
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {formatDate(booking.departureDate)}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Number of travellers
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {booking.travellers}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Total booking price
          </p>
          <p className="mt-1 text-lg font-bold text-blue-700">
            {booking.currency} {booking.totalPrice.toLocaleString("en-US")}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Booking submitted
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {formatDate(booking.createdAt)}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Last updated
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {formatDate(booking.updatedAt)}
          </p>
        </div>
      </div>
    </section>
  );
}

export default BookingDetailsCard;
