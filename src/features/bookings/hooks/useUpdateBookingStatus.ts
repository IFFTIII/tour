
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import bookingService from "../services/bookingService";
import { bookingKeys } from "./useBookings";
import { dashboardKeys } from "../../dashboard/hooks/useDashboardStats";

import type {
  Booking,
  BookingStatus,
} from "../types/booking.types";

export interface UpdateBookingStatusPayload {
  bookingId: string;
  status: BookingStatus;
  rejectionReason?: string;
}

function useUpdateBookingStatus() {
  const queryClient = useQueryClient();

  const updateStatusMutation = useMutation({
    mutationFn: (
      payload: UpdateBookingStatusPayload
    ): Promise<Booking> => {
      return bookingService.updateBookingStatus(
        payload.bookingId,
        payload.status,
        payload.rejectionReason
      );
    },

    onSuccess: async (updatedBooking) => {
      await Promise.all([
        // Refresh booking lists and related booking queries.
        queryClient.invalidateQueries({
          queryKey: bookingKeys.all,
        }),

        // Update the individual booking immediately.
        queryClient.setQueryData(
          bookingKeys.detail(updatedBooking.id),
          updatedBooking
        ),

        // Refresh dashboard statistics and booking chart.
        queryClient.invalidateQueries({
          queryKey: dashboardKeys.all,
        }),
      ]);
    },
  });

  return {
    updateBookingStatus: updateStatusMutation.mutateAsync,
    isUpdating: updateStatusMutation.isPending,
    isError: updateStatusMutation.isError,
    error: updateStatusMutation.error,
    isSuccess: updateStatusMutation.isSuccess,
    reset: updateStatusMutation.reset,
  };
}

export default useUpdateBookingStatus;
