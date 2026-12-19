
import type { BookingStatus } from "../types/booking.types";

interface BookingStatusBadgeProps {
  status: BookingStatus;
}

const statusStyles: Record<BookingStatus, string> = {
  pending:
    "border-amber-400/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
  approved:
    "border-green-400/25 bg-green-500/10 text-green-700 dark:border-green-400/30 dark:bg-green-400/10 dark:text-green-300",
  rejected:
    "border-red-400/25 bg-red-500/10 text-red-700 dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-300",
  cancelled:
    "border-slate-400/25 bg-slate-500/10 text-slate-600 dark:border-slate-500/40 dark:bg-slate-500/15 dark:text-slate-300",
};

function BookingStatusBadge({ status }: BookingStatusBadgeProps) {
  const label =
    status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-md ${statusStyles[status]}`}
    >
      <span
        aria-hidden="true"
        className="mr-2 h-1.5 w-1.5 rounded-full bg-current"
      />
      {label}
    </span>
  );
}

export default BookingStatusBadge;
