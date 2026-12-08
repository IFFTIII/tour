
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import bookingService from "../services/bookingService";
import { bookingKeys } from "./useBookings";

import type {
  Booking,
  CreateBookingPayload,
} from "../types/booking.types";

function useCreateBooking() {
  const queryClient = useQueryClient();

  const createBookingMutation = useMutation({
    mutationFn: (
      payload: CreateBookingPayload
    ): Promise<Booking> => {
      return bookingService.createBooking(payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: bookingKeys.all,
      });
    },
  });

  return {
    createBooking: createBookingMutation.mutateAsync,
    isCreating: createBookingMutation.isPending,
    isError: createBookingMutation.isError,
    error: createBookingMutation.error,
    isSuccess: createBookingMutation.isSuccess,
    reset: createBookingMutation.reset,
  };
}

export default useCreateBooking;
