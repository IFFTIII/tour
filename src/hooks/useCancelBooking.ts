
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import bookingService from "../features/bookings/services/bookingService";
import { bookingKeys } from "../features/bookings/hooks/useBookings";
import { dashboardKeys } from "../features/dashboard/hooks/useDashboardStats";

import type { Booking } from "../features/bookings/types/booking.types";

export interface CancelBookingPayload {
  bookingId: string;
  cancellationReason: string;
}

function useCancelBooking() {
  const queryClient = useQueryClient();

  const cancelMutation = useMutation<
    Booking,
    Error,
    CancelBookingPayload
  >({
    mutationFn: (payload) =>
      bookingService.cancelBooking(
        payload.bookingId,
        payload.cancellationReason
      ),

    onSuccess: async (cancelledBooking) => {
      await Promise.all([
        // Refresh booking lists and related booking queries.
        queryClient.invalidateQueries({
          queryKey: bookingKeys.all,
        }),

        // Update the individual booking immediately.
        queryClient.setQueryData(
          bookingKeys.detail(cancelledBooking.id),
          cancelledBooking
        ),

        // Refresh dashboard statistics and charts.
        queryClient.invalidateQueries({
          queryKey: dashboardKeys.all,
        }),
      ]);
    },
  });

  return {
    cancelBooking: cancelMutation.mutateAsync,
    isCancelling: cancelMutation.isPending,
    isError: cancelMutation.isError,
    error: cancelMutation.error,
    isSuccess: cancelMutation.isSuccess,
    reset: cancelMutation.reset,
  };
}

export default useCancelBooking;
