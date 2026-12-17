
import type { Booking } from "../types/booking.types";
import BookingStatusBadge from "./BookingStatusBadge";

interface BookingDetailsCardProps {
  booking: Booking;
}

function formatDate(date?: string | null): string {
  if (!date) {
    return "Date unavailable";
  }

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

function getReviewerName(
  reviewer: Booking["reviewedBy"]
): string | undefined {
  if (!reviewer || typeof reviewer === "string") {
    return undefined;
  }

  return reviewer.name || reviewer.email;
}

function BookingDetailsCard({
  booking,
}: BookingDetailsCardProps) {
  const reviewerName = getReviewerName(booking.reviewedBy);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">
            Booking reference
          </p>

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

        {booking.endDate && (
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Return date
            </p>

            <p className="mt-1 font-semibold text-slate-800">
              {formatDate(booking.endDate)}
            </p>
          </div>
        )}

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
            {booking.currency}{" "}
            {booking.totalPrice.toLocaleString("en-US")}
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

      {booking.status === "rejected" && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <h3 className="text-sm font-semibold text-red-800">
            Rejection reason
          </h3>

          <p className="mt-2 whitespace-pre-wrap text-sm text-red-700">
            {booking.rejectionReason?.trim() ||
              "No rejection reason was provided."}
          </p>
        </div>
      )}

      {booking.reviewedAt && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-semibold text-slate-800">
            Review information
          </h3>

          <div className="mt-2 space-y-1 text-sm text-slate-600">
            <p>
              <span className="font-medium text-slate-700">
                Reviewed by:
              </span>{" "}
              {reviewerName || "Reviewer information unavailable"}
            </p>

            <p>
              <span className="font-medium text-slate-700">
                Reviewed on:
              </span>{" "}
              {formatDate(booking.reviewedAt)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default BookingDetailsCard;
