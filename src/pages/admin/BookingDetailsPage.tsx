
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

function getNotificationStatusClass(
  status?: "pending" | "sent" | "failed",
): string {
  switch (status) {
    case "sent":
      return "border-[#367F91]/30 bg-[#367F91]/10 text-[#245D6B] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]";
    case "failed":
      return "border-red-300/60 bg-red-50/80 text-red-700 dark:border-red-400/25 dark:bg-red-950/40 dark:text-red-300";
    case "pending":
    default:
      return "border-amber-300/60 bg-amber-50/80 text-amber-800 dark:border-amber-400/25 dark:bg-amber-950/40 dark:text-amber-300";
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

  const panelClass =
    "relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-colors duration-200 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 sm:p-6";

  const innerCardClass =
    "rounded-2xl border border-white/75 bg-white/60 p-4 shadow-sm shadow-[#14243D]/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-800/60 dark:shadow-black/10";

  const inputClass =
    "w-full min-w-0 rounded-xl border border-white/75 bg-white/60 px-4 py-3 text-sm text-[#263F59] shadow-sm shadow-[#14243D]/5 outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:bg-white/80 focus:border-[#367F91]/60 focus:bg-white/90 focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:bg-slate-100/60 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:bg-slate-800 dark:focus:border-[#78B5C0] dark:focus:bg-slate-800 dark:focus:ring-[#78B5C0]/15 dark:disabled:bg-slate-900/70";

  const sectionTitleClass =
    "mt-2 text-lg font-bold text-[#14243D] dark:text-slate-100";

  const sectionDescriptionClass =
    "mt-1 text-sm text-[#53616A] dark:text-slate-400";

  const infoLabelClass =
    "text-xs font-bold uppercase tracking-wide text-[#53616A] dark:text-slate-400";

  const infoValueClass =
    "mt-2 text-sm leading-6 text-[#263F59] dark:text-slate-200";

  const errorAlertClass =
    "relative overflow-hidden rounded-2xl border border-red-300/40 bg-red-50/75 px-5 py-4 text-sm text-red-800 shadow-lg shadow-red-900/5 backdrop-blur-2xl dark:border-red-400/20 dark:bg-red-950/40 dark:text-red-300";

  // Loading State
  if (isLoading) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Booking Details"
          description="Review booking information, customer details, and booking activity."
        />

        <Skeleton variant="rectangular" className="h-40 rounded-3xl" />
        <Skeleton variant="card" className="h-72 rounded-3xl" />
        <Skeleton variant="card" className="h-48 rounded-3xl" />
      </div>
    );
  }

  // Error State
  if (isError || !booking) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Booking Details"
          description="Review booking information, customer details, and booking activity."
        />

        <ErrorState
          title="Booking not found"
          description="The booking could not be loaded. It may have been removed or the reference may be incorrect."
        />

        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => void refetch()}
          >
            Try Again
          </Button>

          <Button
            variant="outline"
            onClick={() => navigate("/admin/bookings")}
          >
            Back to Bookings
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative space-y-6">
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-20 -z-10 h-72 w-72 rounded-full bg-[#78B5C0]/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-96 -z-10 h-80 w-80 rounded-full bg-[#A77E5A]/10 blur-3xl"
      />

      {/* Page Header */}
      <div className="space-y-5">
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

        {/* Reference and Actions */}
        <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 p-4 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#53616A] dark:text-slate-400">
                Booking Reference
              </p>

              <span className="mt-2 inline-flex max-w-full break-all rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#245D6B] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
                #{booking.reference}
              </span>
            </div>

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
      </div>

      {/* Status Update Error */}
      {isStatusUpdateError && (
        <div role="alert" className={errorAlertClass}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-red-300/15 blur-2xl"
          />

          <p className="relative z-10 font-medium">
            {statusUpdateError instanceof Error
              ? statusUpdateError.message
              : "Unable to update this booking. Please try again."}
          </p>
        </div>
      )}

      {/* Cancellation Error */}
      {cancelMutation.isError && (
        <div role="alert" className={errorAlertClass}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-red-300/15 blur-2xl"
          />

          <p className="relative z-10 font-medium">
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
          className="relative overflow-hidden rounded-3xl border border-amber-300/40 bg-amber-50/65 p-5 shadow-xl shadow-amber-900/5 backdrop-blur-2xl dark:border-amber-400/20 dark:bg-amber-950/35 dark:shadow-black/10 sm:p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-300/15 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-400">
                  Departure alert
                </p>

                <h2
                  id="departure-cancellation-heading"
                  className="mt-2 text-lg font-bold text-amber-950 dark:text-amber-100"
                >
                  Departure Cancellation
                </h2>

                <p className="mt-2 max-w-3xl text-sm leading-6 text-amber-900/80 dark:text-amber-200/80">
                  This booking was affected by a departure cancellation.
                  The booking status remains{" "}
                  <span className="font-bold">{booking.status}</span>;
                  it has not been automatically cancelled.
                </p>
              </div>

              <span
                className={`inline-flex w-fit shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold ${
                  departureCancellation.required
                    ? "border-amber-400/50 bg-amber-200/60 text-amber-900 dark:border-amber-300/30 dark:bg-amber-900/40 dark:text-amber-200"
                    : "border-[#367F91]/30 bg-[#367F91]/10 text-[#245D6B] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]"
                }`}
              >
                {departureCancellation.required
                  ? "Handling required"
                  : "Handling completed"}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className={innerCardClass}>
                <p className={infoLabelClass}>Cancellation reason</p>
                <p className={`${infoValueClass} whitespace-pre-wrap`}>
                  {departureCancellation.reason || "No reason recorded."}
                </p>
              </div>

              <div className={innerCardClass}>
                <p className={infoLabelClass}>Marked at</p>
                <p className={infoValueClass}>
                  {formatCancellationDate(departureCancellation.markedAt)}
                </p>
              </div>

              <div className={innerCardClass}>
                <p className={infoLabelClass}>Customer notification</p>

                <span
                  className={`mt-2 inline-flex rounded-full border px-3 py-1 text-xs font-bold ${getNotificationStatusClass(
                    departureCancellation.notificationStatus,
                  )}`}
                >
                  {getNotificationStatusLabel(
                    departureCancellation.notificationStatus,
                  )}
                </span>

                {departureCancellation.notificationSentAt && (
                  <p className="mt-2 text-xs text-[#53616A] dark:text-slate-400">
                    Sent at:{" "}
                    {formatCancellationDate(
                      departureCancellation.notificationSentAt,
                    )}
                  </p>
                )}

                {departureCancellation.notificationStatus === "failed" &&
                  departureCancellation.notificationLastError && (
                    <p className="mt-2 wrap-break-words text-xs leading-5 text-red-700 dark:text-red-300">
                      Notification error:{" "}
                      {departureCancellation.notificationLastError}
                    </p>
                  )}
              </div>

              <div className={innerCardClass}>
                <p className={infoLabelClass}>Handling details</p>

                {departureCancellation.required ? (
                  <p className="mt-2 text-sm leading-6 text-amber-800 dark:text-amber-300">
                    This booking still requires admin handling.
                  </p>
                ) : (
                  <>
                    <p className="mt-2 text-sm text-[#263F59] dark:text-slate-200">
                      Handled at:{" "}
                      {formatCancellationDate(
                        departureCancellation.handledAt,
                      )}
                    </p>

                    {departureCancellation.handledBy && (
                      <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
                        A handling user has been recorded.
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>

            {departureCancellation.required && (
              <p className="mt-5 border-t border-amber-300/40 pt-4 text-sm leading-6 text-amber-900/80 dark:border-amber-300/20 dark:text-amber-200/80">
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
        <div className="mb-5 border-b border-white/70 pb-4 dark:border-white/10">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#367F91] dark:text-[#9BD4DE]">
            Booking overview
          </p>

          <h2 className={sectionTitleClass}>Booking Information</h2>

          <p className={sectionDescriptionClass}>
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
        <div className="mb-5 border-b border-white/70 pb-4 dark:border-white/10">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#367F91] dark:text-[#9BD4DE]">
            Activity history
          </p>

          <h2 className={sectionTitleClass}>Booking Activity</h2>

          <p className={sectionDescriptionClass}>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14243D]/55 p-4 backdrop-blur-md dark:bg-black/70"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-booking-title"
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/70 bg-white/85 p-6 shadow-2xl shadow-[#14243D]/25 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/95 dark:shadow-black/40"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#78B5C0]/15 blur-3xl"
            />

            <div className="relative z-10">
              <div className="mb-5">
                <span className="inline-flex rounded-full border border-red-200/70 bg-red-50/80 px-3 py-1.5 text-xs font-bold text-red-700 dark:border-red-400/20 dark:bg-red-950/50 dark:text-red-300">
                  Booking cancellation
                </span>

                <h2
                  id="cancel-booking-title"
                  className="mt-3 text-xl font-bold text-[#14243D] dark:text-slate-100"
                >
                  Cancel Booking
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#53616A] dark:text-slate-400">
                  Are you sure you want to cancel booking{" "}
                  <span className="font-bold text-[#14243D] dark:text-slate-100">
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
                    className="mb-2 block text-sm font-bold text-[#263F59] dark:text-slate-300"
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
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-1 text-right text-xs text-[#53616A] dark:text-slate-400">
                    {cancellationReason.length}/1000
                  </p>
                </div>

                {cancellationError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-300/40 bg-red-50/80 px-4 py-3 text-sm font-medium text-red-700 backdrop-blur-xl dark:border-red-400/20 dark:bg-red-950/40 dark:text-red-300"
                  >
                    {cancellationError}
                  </p>
                )}

                <div className="flex flex-wrap justify-end gap-3 border-t border-white/70 pt-4 dark:border-white/10">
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
