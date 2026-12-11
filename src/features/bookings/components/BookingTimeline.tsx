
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
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">
        Booking Timeline
      </h3>

      <div className="mt-6 space-y-6">
        <div className="relative flex gap-4">
          <div className="flex flex-col items-center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            </span>

            {showStatusUpdate && (
              <span className="mt-2 h-full w-px bg-slate-200" />
            )}
          </div>

          <div className="pb-2">
            <p className="font-semibold text-slate-800">
              Booking submitted
            </p>

            <p className="mt-1 text-sm text-slate-500">
              {formatDateTime(booking.createdAt)}
            </p>
          </div>
        </div>

        {showStatusUpdate && (
          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
            </div>

            <div>
              <p className="font-semibold text-slate-800">
                Current booking status
              </p>

              <div className="mt-2">
                <BookingStatusBadge status={booking.status} />
              </div>

              <p className="mt-2 text-sm text-slate-500">
                Last updated: {formatDateTime(booking.updatedAt)}
              </p>
            </div>
          </div>
        )}

        {isPending && !hasBeenUpdated && (
          <div className="ml-12 rounded-lg bg-amber-50 p-3">
            <p className="text-sm font-medium text-amber-800">
              Your booking is awaiting review.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default BookingTimeline;
