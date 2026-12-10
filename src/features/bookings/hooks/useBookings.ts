
import { useQuery } from "@tanstack/react-query";

import bookingService from "../services/bookingService";

import type {
  Booking,
  BookingFilters,
} from "../types/booking.types";

export const bookingKeys = {
  all: ["bookings"] as const,

  lists: () => [...bookingKeys.all, "list"] as const,

  list: (filters: BookingFilters) =>
    [...bookingKeys.lists(), filters] as const,

  details: () => [...bookingKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...bookingKeys.details(), id] as const,
};

interface UseBookingsResult {
  bookings: Booking[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
}

function useBookings(
  filters: BookingFilters
): UseBookingsResult {
  const bookingsQuery = useQuery<Booking[], Error>({
    queryKey: bookingKeys.list(filters),

    queryFn: () => bookingService.getBookings(filters),

    staleTime: 1000 * 60 * 2,

    retry: 1,
  });

  return {
    bookings: bookingsQuery.data ?? [],

    isLoading: bookingsQuery.isPending,

    isError: bookingsQuery.isError,

    error: bookingsQuery.error,

    refetch: () => {
      void bookingsQuery.refetch();
    },
  };
}

export default useBookings;
