
import Button from "../../../components/ui/Button";
import type { BookingStatus } from "../schemas/booking.types";

interface ReviewActionsProps {
  status: BookingStatus;
  loading?: boolean;
  onApprove: () => void;
  onReject: () => void;
}

function ReviewActions({
  status,
  loading = false,
  onApprove,
  onReject,
}: ReviewActionsProps) {
  if (status !== "Pending") {
    return (
      <p className="text-sm font-medium text-slate-500">
        This booking has already been reviewed.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="primary"
        size="md"
        loading={loading}
        disabled={loading}
        onClick={onApprove}
      >
        Approve Booking
      </Button>

      <Button
        variant="danger"
        size="md"
        disabled={loading}
        onClick={onReject}
      >
        Reject Booking
      </Button>
    </div>
  );
}

export default ReviewActions;
