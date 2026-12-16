
import { useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import Button from "../../components/ui/Button";
import Skeleton from "../../components/feedback/Skeleton";
import ErrorState from "../../components/feedback/ErrorState";

import BookingDetailsCard from "../../features/bookings/components/BookingDetailsCard";
import CustomerInfo from "../../features/bookings/components/CustomerInfo";
import BookingTimeline from "../../features/bookings/components/BookingTimeline";
import ReviewActions from "../../features/bookings/components/ReviewActions";
import RejectBookingDialog from "../../features/bookings/components/RejectBookingDialog";

import bookingService from "../../features/bookings/services/bookingService";
import useUpdateBookingStatus from "../../features/bookings/hooks/useUpdateBookingStatus";

function BookingDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancellationReason, setCancellationReason] = useState("");
  const [cancellationError, setCancellationError] = useState("");

  const {
    data: booking,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["bookings", "detail", id],
    queryFn: () => bookingService.getBooking(id!),
    enabled: Boolean(id),
  });

  const {
    updateBookingStatus,
    isUpdating,
  } = useUpdateBookingStatus();

  const cancelMutation = useMutation({
    mutationFn: ({
      bookingId,
      reason,
    }: {
      bookingId: string;
      reason: string;
    }) => bookingService.cancelBooking(bookingId, reason),

    onSuccess: async (updatedBooking) => {
      queryClient.setQueryData(
        ["bookings", "detail", updatedBooking.id],
        updatedBooking
      );

      setCancelDialogOpen(false);
      setCancellationReason("");
      setCancellationError("");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["bookings"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["booking-stats"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["bookingStats"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard"],
        }),
      ]);
    },
  });

  const canCancelBooking =
    booking?.status === "pending" ||
    booking?.status === "approved";

  const handleApprove = async () => {
    if (!id || !booking || booking.status !== "pending") {
      return;
    }

    try {
      await updateBookingStatus({
        bookingId: id,
        status: "approved",
      });

      await refetch();
    } catch (error) {
      console.error("Booking approval failed:", error);
    }
  };

  const handleReject = async (reason: string) => {
    if (!id || !booking || booking.status !== "pending") {
      return;
    }

    try {
      await updateBookingStatus({
        bookingId: id,
        status: "rejected",
        rejectionReason: reason,
      });

      setRejectDialogOpen(false);
      await refetch();
    } catch (error) {
      console.error("Booking rejection failed:", error);
    }
  };

  const handleCancelBooking = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!id || !booking || !canCancelBooking) {
      return;
    }

    const reason = cancellationReason.trim();

    if (reason.length < 3) {
      setCancellationError(
        "Cancellation reason must contain at least 3 characters."
      );
      return;
    }

    if (reason.length > 1000) {
      setCancellationError(
        "Cancellation reason cannot exceed 1000 characters."
      );
      return;
    }

    setCancellationError("");

    cancelMutation.mutate({
      bookingId: id,
      reason,
    });
  };

  const handleCloseCancelDialog = () => {
    if (cancelMutation.isPending) {
      return;
    }

    setCancelDialogOpen(false);
    setCancellationReason("");
    setCancellationError("");
    cancelMutation.reset();
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton variant="rectangular" className="h-10 w-64" />
        <Skeleton variant="card" className="h-72" />
        <Skeleton variant="card" className="h-48" />
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <ErrorState
        title="Booking not found"
        description="The booking could not be loaded. It may have been removed or the reference may be incorrect."
        retry={() => {
          void refetch();
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Button
            variant="outline"
            onClick={() => navigate("/admin/bookings")}
          >
            Back to Bookings
          </Button>

          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Booking Details
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Reference: {booking.reference}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ReviewActions
            status={booking.status}
            loading={isUpdating || cancelMutation.isPending}
            onApprove={handleApprove}
            onReject={() => setRejectDialogOpen(true)}
          />

          {canCancelBooking && (
            <Button
              variant="outline"
              disabled={isUpdating || cancelMutation.isPending}
              onClick={() => {
                setCancellationReason("");
                setCancellationError("");
                cancelMutation.reset();
                setCancelDialogOpen(true);
              }}
            >
              Cancel Booking
            </Button>
          )}
        </div>
      </div>

      {cancelMutation.isError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {cancelMutation.error.message ||
            "Unable to cancel this booking. Please try again."}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <BookingDetailsCard booking={booking} />

        <CustomerInfo
          customer={{
            fullName: booking.fullName,
            email: booking.email,
            phone: booking.phone,
            travellers: booking.travellers,
          }}
        />
      </div>

      <BookingTimeline booking={booking} />

      <RejectBookingDialog
        open={rejectDialogOpen}
        bookingReference={booking.reference}
        loading={isUpdating}
        onConfirm={handleReject}
        onCancel={() => setRejectDialogOpen(false)}
      />

      {cancelDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-booking-title"
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <h2
              id="cancel-booking-title"
              className="text-lg font-bold text-slate-900"
            >
              Cancel Booking
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Are you sure you want to cancel booking{" "}
              <span className="font-semibold text-slate-900">
                {booking.reference}
              </span>
              ? This action cannot be undone.
            </p>

            <form
              onSubmit={handleCancelBooking}
              className="mt-5 space-y-4"
            >
              <div>
                <label
                  htmlFor="booking-cancellation-reason"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Cancellation reason
                </label>

                <textarea
                  id="booking-cancellation-reason"
                  value={cancellationReason}
                  onChange={(event) => {
                    setCancellationReason(event.target.value);
                    setCancellationError("");
                  }}
                  rows={4}
                  maxLength={1000}
                  required
                  disabled={cancelMutation.isPending}
                  placeholder="Enter the reason for cancelling this booking..."
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                />

                <p className="mt-1 text-right text-xs text-slate-400">
                  {cancellationReason.length}/1000
                </p>
              </div>

              {cancellationError && (
                <p role="alert" className="text-sm text-red-600">
                  {cancellationError}
                </p>
              )}

              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  disabled={cancelMutation.isPending}
                  onClick={handleCloseCancelDialog}
                >
                  Keep Booking
                </Button>

                <Button
                  type="submit"
                  disabled={
                    cancelMutation.isPending ||
                    cancellationReason.trim().length < 3
                  }
                >
                  {cancelMutation.isPending
                    ? "Cancelling..."
                    : "Confirm Cancellation"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingDetailsPage;
