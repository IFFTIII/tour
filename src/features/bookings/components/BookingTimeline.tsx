
import type { Booking } from "../types/booking.types";
import BookingStatusBadge from "./BookingStatusBadge";

interface BookingTimelineProps {
  booking: Pick<Booking, "status" | "createdAt" | "updatedAt">;
}

function formatDateTime(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function BookingTimeline({ booking }: BookingTimelineProps) {
  const hasBeenUpdated =
    new Date(booking.updatedAt).getTime() >
    new Date(booking.createdAt).getTime();

  const isPending = booking.status === "pending";

  const showStatusUpdate = hasBeenUpdated || !isPending;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/75 dark:hover:shadow-black/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="relative z-10">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Booking Timeline
        </h3>

        <div className="mt-6 space-y-6">
          <div className="relative flex gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-blue-700 shadow-sm dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              </span>

              {showStatusUpdate && (
                <span className="mt-2 h-full min-h-8 w-px bg-linear-to-b from-blue-300/60 to-white/20 dark:from-blue-400/50 dark:to-white/5" />
              )}
            </div>

            <div className="min-w-0 pb-2">
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                Booking submitted
              </p>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {formatDateTime(booking.createdAt)}
              </p>
            </div>
          </div>

          {showStatusUpdate && (
            <div className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-400/20 bg-slate-500/10 dark:border-slate-400/20 dark:bg-slate-400/10">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-500 dark:bg-slate-400" />
              </div>

              <div className="min-w-0">
                <p className="font-semibold text-slate-800 dark:text-slate-100">
                  Current booking status
                </p>

                <div className="mt-2">
                  <BookingStatusBadge status={booking.status} />
                </div>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Last updated: {formatDateTime(booking.updatedAt)}
                </p>
              </div>
            </div>
          )}

          {isPending && !hasBeenUpdated && (
            <div className="ml-12 rounded-xl border border-amber-400/25 bg-amber-500/5 p-3 backdrop-blur-md dark:border-amber-400/20 dark:bg-amber-400/10">
              <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                Your booking is awaiting review.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default BookingTimeline;
