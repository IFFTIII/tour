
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
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-700/70 dark:bg-slate-900/45 dark:shadow-black/20 dark:hover:bg-slate-900/60 dark:hover:shadow-black/30">
      {/* Subtle ambient background */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl dark:bg-cyan-400/10"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Booking reference
          </p>

          <h2 className="mt-1 wrap-break-words text-xl font-bold text-slate-900 dark:text-slate-100">
            {booking.reference}
          </h2>
        </div>

        <BookingStatusBadge status={booking.status} />
      </div>

      <div className="relative z-10 my-6 border-t border-white/60 dark:border-slate-700/70" />

      <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/50 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-800/45">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Tour package
          </p>

          <p className="mt-1 wrap-break-words font-semibold text-slate-800 dark:text-slate-100">
            {booking.packageTitle}
          </p>
        </div>

        <div className="rounded-xl border border-white/50 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-800/45">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Departure date
          </p>

          <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
            {formatDate(booking.departureDate)}
          </p>
        </div>

        {booking.endDate && (
          <div className="rounded-xl border border-white/50 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-800/45">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Return date
            </p>

            <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
              {formatDate(booking.endDate)}
            </p>
          </div>
        )}

        <div className="rounded-xl border border-white/50 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-800/45">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Number of travellers
          </p>

          <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
            {booking.travellers}
          </p>
        </div>

        <div className="rounded-xl border border-blue-200/40 bg-blue-50/30 p-4 backdrop-blur-xl dark:border-cyan-800/50 dark:bg-cyan-950/30">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Total booking price
          </p>

          <p className="mt-1 text-lg font-bold text-blue-700 dark:text-cyan-300">
            {booking.currency}{" "}
            {booking.totalPrice.toLocaleString("en-US")}
          </p>
        </div>

        <div className="rounded-xl border border-white/50 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-800/45">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Booking submitted
          </p>

          <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
            {formatDate(booking.createdAt)}
          </p>
        </div>

        <div className="rounded-xl border border-white/50 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-800/45">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Last updated
          </p>

          <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
            {formatDate(booking.updatedAt)}
          </p>
        </div>
      </div>

      {booking.status === "rejected" && (
        <div className="relative z-10 mt-6 rounded-xl border border-red-200/70 bg-red-50/45 p-4 shadow-sm shadow-red-900/5 backdrop-blur-xl dark:border-red-900/60 dark:bg-red-950/30 dark:shadow-black/20">
          <h3 className="text-sm font-semibold text-red-800 dark:text-red-300">
            Rejection reason
          </h3>

          <p className="mt-2 whitespace-pre-wrap wrap-break-words text-sm leading-6 text-red-700 dark:text-red-200">
            {booking.rejectionReason?.trim() ||
              "No rejection reason was provided."}
          </p>
        </div>
      )}

      {booking.reviewedAt && (
        <div className="relative z-10 mt-6 rounded-xl border border-white/60 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-800/45">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Review information
          </h3>

          <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>
              <span className="font-medium text-slate-700 dark:text-slate-200">
                Reviewed by:
              </span>{" "}
              {reviewerName || "Reviewer information unavailable"}
            </p>

            <p>
              <span className="font-medium text-slate-700 dark:text-slate-200">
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
