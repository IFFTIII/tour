
import { useEffect, useState } from "react";
import Textarea from "../../../components/ui/Textarea";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";

interface RejectBookingDialogProps {
  open: boolean;
  bookingReference: string;
  loading?: boolean;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
}

function RejectBookingDialog({
  open,
  bookingReference,
  loading = false,
  onConfirm,
  onCancel,
}: RejectBookingDialogProps) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setReason("");
      setError("");
    }
  }, [open]);

  const handleReject = () => {
    if (loading) {
      return;
    }

    const trimmedReason = reason.trim();

    if (!trimmedReason) {
      setError("Please provide a reason for rejecting this booking.");
      return;
    }

    if (trimmedReason.length > 500) {
      setError("The rejection reason cannot exceed 500 characters.");
      return;
    }

    onConfirm(trimmedReason);
  };

  const handleCancel = () => {
    if (loading) {
      return;
    }

    setReason("");
    setError("");
    onCancel();
  };

  return (
    <ConfirmDialog
      open={open}
      title="Reject Booking"
      message={`Are you sure you want to reject booking ${bookingReference}?`}
      confirmLabel="Reject Booking"
      cancelLabel="Cancel"
      confirmVariant="danger"
      loading={loading}
      onConfirm={handleReject}
      onCancel={handleCancel}
    >
      <div className="space-y-2">
        <div className="rounded-xl border border-red-400/20 bg-red-500/5 p-3 dark:border-red-400/25 dark:bg-red-400/10">
          <p className="text-sm leading-5 text-red-700 dark:text-red-300">
            This action will reject the booking request. Please provide a
            clear reason so the customer understands the decision.
          </p>
        </div>

        <Textarea
          label="Reason for Rejection"
          value={reason}
          onChange={(value) => {
            setReason(value);
            setError("");
          }}
          placeholder="Explain why this booking is being rejected..."
          rows={4}
          error={error}
        />

        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Maximum 500 characters.
          </p>

          <p
            className={`text-xs font-medium ${
              reason.length > 500
                ? "text-red-600 dark:text-red-400"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {reason.length}/500
          </p>
        </div>
      </div>
    </ConfirmDialog>
  );
}

export default RejectBookingDialog;
