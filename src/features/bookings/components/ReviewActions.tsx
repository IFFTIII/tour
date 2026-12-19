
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
      <div className="rounded-xl border border-white/60 bg-white/30 px-4 py-3 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-800/50">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {getStatusMessage(status)}
        </p>
      </div>
    );
  }

  return (
    <div className="relative space-y-3 overflow-hidden rounded-2xl border border-white/70 bg-white/35 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/45 dark:border-slate-700/70 dark:bg-slate-800/55 dark:shadow-black/20 dark:hover:bg-slate-800/70">
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-400/15" />

      <div className="relative z-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Booking review
        </p>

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
          <div
            className="mt-3 rounded-xl border border-amber-300/40 bg-amber-50/60 px-3 py-2 backdrop-blur-xl dark:border-amber-500/30 dark:bg-amber-950/30"
            role="status"
          >
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              {approvalDisabledReason}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReviewActions;
