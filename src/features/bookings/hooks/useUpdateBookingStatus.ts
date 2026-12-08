
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import bookingService from "../services/bookingService";
import { bookingKeys } from "./useBookings";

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
        queryClient.invalidateQueries({
          queryKey: bookingKeys.all,
        }),

        queryClient.setQueryData(
          bookingKeys.detail(updatedBooking.id),
          updatedBooking
        ),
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
