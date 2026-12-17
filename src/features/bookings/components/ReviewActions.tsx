
import Button from "../../../components/ui/Button";
import type { BookingStatus } from "../types/booking.types";

interface ReviewActionsProps {
  status: BookingStatus;
  loading?: boolean;
  approvalDisabled?: boolean;
  approvalDisabledReason?: string;
  onApprove: () => void;
  onReject: () => void;
}

function getStatusMessage(status: BookingStatus): string {
  switch (status) {
    case "approved":
      return "This booking has been approved.";

    case "rejected":
      return "This booking has been rejected.";

    case "cancelled":
      return "This booking has been cancelled.";

    case "pending":
      return "This booking is awaiting review.";

    default:
      return "Booking status unavailable.";
  }
}

function ReviewActions({
  status,
  loading = false,
  approvalDisabled = false,
  approvalDisabledReason,
  onApprove,
  onReject,
}: ReviewActionsProps) {
  if (status !== "pending") {
    return (
      <p className="text-sm font-medium text-slate-500">
        {getStatusMessage(status)}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-3">
        <Button
          variant="primary"
          size="md"
          loading={loading}
          disabled={loading || approvalDisabled}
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

      {approvalDisabled && approvalDisabledReason && (
        <p className="max-w-sm text-xs text-amber-700" role="status">
          {approvalDisabledReason}
        </p>
      )}
    </div>
  );
}

export default ReviewActions;
