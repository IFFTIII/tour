
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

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

  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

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

        <ReviewActions
          status={booking.status}
          loading={isUpdating}
          onApprove={handleApprove}
          onReject={() => setRejectDialogOpen(true)}
        />
      </div>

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
    </div>
  );
}

export default BookingDetailsPage;
