
import type { BookingStatus } from "../schemas/booking.types";

interface BookingStatusBadgeProps {
  status: BookingStatus;
}

const statusStyles: Record<BookingStatus, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

function BookingStatusBadge({ status }: BookingStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

export default BookingStatusBadge;
