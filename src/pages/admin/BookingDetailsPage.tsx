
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
import AdminPageHeader from "../../layouts/AdminPageHeader";

import BookingDetailsCard from "../../features/bookings/components/BookingDetailsCard";
import CustomerInfo from "../../features/bookings/components/CustomerInfo";
import BookingTimeline from "../../features/bookings/components/BookingTimeline";
import ReviewActions from "../../features/bookings/components/ReviewActions";
import RejectBookingDialog from "../../features/bookings/components/RejectBookingDialog";

import bookingService from "../../features/bookings/services/bookingService";
import useUpdateBookingStatus from "../../features/bookings/hooks/useUpdateBookingStatus";
import { bookingKeys } from "../../features/bookings/hooks/useBookings";
import { dashboardKeys } from "../../features/dashboard/hooks/useDashboardStats";

function formatCancellationDate(value?: string | null): string {
  if (!value) return "Not recorded";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleString();
}

function getNotificationStatusLabel(
  status?: "pending" | "sent" | "failed",
): string {
  switch (status) {
    case "sent":
      return "Sent successfully";
    case "failed":
      return "Failed";
    case "pending":
    default:
      return "Pending";
  }
}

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
    queryKey: id ? bookingKeys.detail(id) : bookingKeys.details(),
    queryFn: () => bookingService.getBooking(id!),
    enabled: Boolean(id),
  });

  const {
    updateBookingStatus,
    isUpdating,
    isError: isStatusUpdateError,
    error: statusUpdateError,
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
        bookingKeys.detail(updatedBooking.id),
        updatedBooking,
      );

      setCancelDialogOpen(false);
      setCancellationReason("");
      setCancellationError("");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: bookingKeys.all,
        }),
        queryClient.invalidateQueries({
          queryKey: dashboardKeys.all,
        }),
      ]);
    },
  });

  const departureCancellation = booking?.departureCancellation;

  const isAffectedByDepartureCancellation =
    departureCancellation?.required === true;

  const canCancelBooking =
    booking?.status === "pending" ||
    booking?.status === "approved";

  const handleApprove = async () => {
    if (
      !id ||
      !booking ||
      booking.status !== "pending" ||
      isAffectedByDepartureCancellation
    ) {
      return;
    }

    try {
      await updateBookingStatus({
        bookingId: id,
        status: "approved",
      });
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
    } catch (error) {
      console.error("Booking rejection failed:", error);
    }
  };

  const handleCancelBooking = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!id || !booking || !canCancelBooking) {
      return;
    }

    const reason = cancellationReason.trim();

    if (reason.length < 3) {
      setCancellationError(
        "Cancellation reason must contain at least 3 characters.",
      );
      return;
    }

    if (reason.length > 1000) {
      setCancellationError(
        "Cancellation reason cannot exceed 1000 characters.",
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
    if (cancelMutation.isPending) return;

    setCancelDialogOpen(false);
    setCancellationReason("");
    setCancellationError("");
    cancelMutation.reset();
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton variant="rectangular" className="h-40" />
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

  const panelClass =
    "rounded-2xl border border-white/70 bg-white/60 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl sm:p-6";

  const innerCardClass =
    "rounded-xl border border-white/70 bg-white/45 p-4 shadow-sm backdrop-blur-lg";

  return (
    <div className="relative space-y-6">
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-20 -z-10 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-80 -z-10 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl"
      />

      {/* Page Header */}
      <div className="flex flex-col gap-4">
        <Button
          variant="outline"
          onClick={() => navigate("/admin/bookings")}
        >
          Back to Bookings
        </Button>

        <AdminPageHeader
          title="Booking Details"
          description="Review booking information, customer details, and booking activity."
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex max-w-full break-all rounded-full border border-blue-200/70 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-blue-800 backdrop-blur-lg">
            Booking Reference: #{booking.reference}
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <ReviewActions
              status={booking.status}
              loading={isUpdating || cancelMutation.isPending}
              approvalDisabled={isAffectedByDepartureCancellation}
              approvalDisabledReason={
                isAffectedByDepartureCancellation
                  ? "This booking cannot be approved because its departure has been cancelled."
                  : undefined
              }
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
      </div>

      {/* Status Update Error */}
      {isStatusUpdateError && (
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/70 px-5 py-4 text-sm text-red-700 shadow-lg shadow-red-900/5 backdrop-blur-2xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-red-300/15 blur-2xl"
          />

          <p className="relative z-10">
            {statusUpdateError instanceof Error
              ? statusUpdateError.message
              : "Unable to update this booking. Please try again."}
          </p>
        </div>
      )}

      {/* Cancellation Error */}
      {cancelMutation.isError && (
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/70 px-5 py-4 text-sm text-red-700 shadow-lg shadow-red-900/5 backdrop-blur-2xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-red-300/15 blur-2xl"
          />

          <p className="relative z-10">
            {cancelMutation.error instanceof Error
              ? cancelMutation.error.message
              : "Unable to cancel this booking. Please try again."}
          </p>
        </div>
      )}

      {/* Departure Cancellation Information */}
      {departureCancellation && (
        <section
          aria-labelledby="departure-cancellation-heading"
          className="relative overflow-hidden rounded-2xl border border-amber-200/70 bg-amber-50/65 p-5 shadow-lg shadow-amber-900/5 backdrop-blur-2xl sm:p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-300/15 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h2
                  id="departure-cancellation-heading"
                  className="text-lg font-semibold text-amber-900"
                >
                  Departure Cancellation
                </h2>

                <p className="mt-1 text-sm leading-6 text-amber-800">
                  This booking was affected by a departure cancellation.
                  The booking status remains{" "}
                  <span className="font-semibold">{booking.status}</span>;
                  it has not been automatically cancelled.
                </p>
              </div>

              <span
                className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold ${
                  departureCancellation.required
                    ? "border-amber-300/60 bg-amber-200/60 text-amber-900"
                    : "border-green-300/60 bg-green-100/70 text-green-800"
                }`}
              >
                {departureCancellation.required
                  ? "Handling required"
                  : "Handling completed"}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className={innerCardClass}>
                <p className="text-xs font-medium uppercase tracking-wide text-amber-700">
                  Cancellation reason
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-800">
                  {departureCancellation.reason || "No reason recorded."}
                </p>
              </div>

              <div className={innerCardClass}>
                <p className="text-xs font-medium uppercase tracking-wide text-amber-700">
                  Marked at
                </p>
                <p className="mt-2 text-sm text-slate-800">
                  {formatCancellationDate(departureCancellation.markedAt)}
                </p>
              </div>

              <div className={innerCardClass}>
                <p className="text-xs font-medium uppercase tracking-wide text-amber-700">
                  Customer notification
                </p>

                <p className="mt-2 text-sm font-semibold text-slate-800">
                  {getNotificationStatusLabel(
                    departureCancellation.notificationStatus,
                  )}
                </p>

                {departureCancellation.notificationSentAt && (
                  <p className="mt-1 text-xs text-slate-500">
                    Sent at:{" "}
                    {formatCancellationDate(
                      departureCancellation.notificationSentAt,
                    )}
                  </p>
                )}

                {departureCancellation.notificationStatus === "failed" &&
                  departureCancellation.notificationLastError && (
                    <p className="mt-2 wrap-break-word text-xs text-red-700">
                      Notification error:{" "}
                      {departureCancellation.notificationLastError}
                    </p>
                  )}
              </div>

              <div className={innerCardClass}>
                <p className="text-xs font-medium uppercase tracking-wide text-amber-700">
                  Handling details
                </p>

                {departureCancellation.required ? (
                  <p className="mt-2 text-sm text-amber-800">
                    This booking still requires admin handling.
                  </p>
                ) : (
                  <>
                    <p className="mt-2 text-sm text-slate-800">
                      Handled at:{" "}
                      {formatCancellationDate(
                        departureCancellation.handledAt,
                      )}
                    </p>

                    {departureCancellation.handledBy && (
                      <p className="mt-1 text-xs text-slate-500">
                        A handling user has been recorded.
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>

            {departureCancellation.required && (
              <p className="mt-4 border-t border-amber-200/70 pt-4 text-sm leading-6 text-amber-800">
                Review this customer's situation and contact them regarding
                the next steps. Do not treat the notification as confirmation
                of a refund or individual booking cancellation.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Booking Information */}
      <section className={panelClass}>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Booking Information
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Package, departure, pricing and customer information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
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
      </section>

      {/* Booking Activity */}
      <section className={panelClass}>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Booking Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review the recorded history and status changes for this booking.
          </p>
        </div>

        <BookingTimeline booking={booking} />
      </section>

      {/* Rejection Dialog */}
      <RejectBookingDialog
        open={rejectDialogOpen}
        bookingReference={booking.reference}
        loading={isUpdating}
        onConfirm={handleReject}
        onCancel={() => setRejectDialogOpen(false)}
      />

      {/* Cancellation Dialog */}
      {cancelDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-booking-title"
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/70 bg-white/85 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-2xl"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl"
            />

            <div className="relative z-10">
              <div className="mb-5">
                <span className="inline-flex rounded-full border border-red-200/70 bg-red-50/70 px-3 py-1 text-xs font-semibold text-red-700">
                  Booking cancellation
                </span>

                <h2
                  id="cancel-booking-title"
                  className="mt-3 text-xl font-bold text-slate-900"
                >
                  Cancel Booking
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Are you sure you want to cancel booking{" "}
                  <span className="font-semibold text-slate-900">
                    {booking.reference}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>

              <form
                onSubmit={handleCancelBooking}
                className="space-y-4"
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
                    className="w-full min-w-0 rounded-xl border border-white/70 bg-white/45 px-4 py-3 text-sm text-slate-800 shadow-sm shadow-slate-900/5 outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:bg-white/60 focus:border-blue-300 focus:bg-white/70 focus:ring-4 focus:ring-blue-100/70 disabled:cursor-not-allowed disabled:bg-slate-100/60"
                  />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {cancellationReason.length}/1000
                  </p>
                </div>

                {cancellationError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200/70 bg-red-50/70 px-4 py-3 text-sm text-red-700"
                  >
                    {cancellationError}
                  </p>
                )}

                <div className="flex flex-wrap justify-end gap-3 border-t border-white/60 pt-4">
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
                    variant="danger"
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
        </div>
      )}
    </div>
  );
}

export default BookingDetailsPage;
