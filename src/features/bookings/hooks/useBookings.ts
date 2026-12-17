
import { useQuery } from "@tanstack/react-query";

import bookingService from "../services/bookingService";

import type {
  Booking,
  BookingFilters,
  BookingPagination,
} from "../types/booking.types";

import type { BookingListResult } from "../services/bookingService";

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
  pagination: BookingPagination | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
}

function useBookings(
  filters: BookingFilters
): UseBookingsResult {
  const bookingsQuery = useQuery<BookingListResult, Error>({
    queryKey: bookingKeys.list(filters),

    queryFn: () => bookingService.getBookings(filters),

    staleTime: 1000 * 60 * 2,

    retry: 1,
  });

  return {
    bookings: bookingsQuery.data?.bookings ?? [],

    pagination: bookingsQuery.data?.pagination,

    isLoading: bookingsQuery.isPending,

    isError: bookingsQuery.isError,

    error: bookingsQuery.error,

    refetch: () => {
      void bookingsQuery.refetch();
    },
  };
}

export default useBookings;
