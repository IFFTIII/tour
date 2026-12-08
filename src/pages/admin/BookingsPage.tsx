
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import EmptyState from "../../components/feedback/EmptyState";
import ErrorState from "../../components/feedback/ErrorState";

import BookingTable from "../../features/bookings/components/BookingTable";
import BookingFilters from "../../features/bookings/components/BookingFilters";
import StatusTabs from "../../features/bookings/components/StatusTabs";

import useBookings from "../../features/bookings/hooks/useBookings";

import type {
  BookingFilters as BookingFilterValues,
  BookingStatus,
} from "../../features/bookings/types/booking.types";

type StatusFilter = "All" | BookingStatus;

function BookingsPage() {
  const navigate = useNavigate();

  const [filters, setFilters] = useState<BookingFilterValues>({
    search: "",
    status: "",
    startDate: "",
    endDate: "",
  });

  const {
    bookings,
    isLoading,
    isError,
    error,
    refetch,
  } = useBookings(filters);

  // Always work with an array.
  const bookingList = bookings ?? [];

  // Calculate booking statistics.
  const counts = useMemo(() => {
    return {
      total: bookingList.length,

      pending: bookingList.filter(
        (booking) => booking.status === "Pending"
      ).length,

      approved: bookingList.filter(
        (booking) => booking.status === "Approved"
      ).length,

      rejected: bookingList.filter(
        (booking) => booking.status === "Rejected"
      ).length,
    };
  }, [bookingList]);

  // Handle booking status tabs.
  const handleStatusChange = (status: StatusFilter) => {
    setFilters((previous) => ({
      ...previous,
      status: status === "All" ? "" : status,
    }));
  };

  // Reset all filters.
  const handleReset = () => {
    setFilters({
      search: "",
      status: "",
      startDate: "",
      endDate: "",
    });
  };

  // Handle loading error.
  if (isError) {
    return (
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Booking Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review and manage customer booking requests.
          </p>
        </div>

        <ErrorState
          title="Unable to load bookings"
          description={
            error instanceof Error
              ? error.message
              : "Please try again to retrieve booking records."
          }
          retry={() => {
            void refetch();
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Booking Management
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Review and manage customer booking requests.
        </p>
      </div>

      {/* Booking Status Tabs */}
      <StatusTabs
        activeStatus={filters.status || "All"}
        counts={counts}
        onChange={handleStatusChange}
      />

      {/* Search and Filters */}
      <BookingFilters
        filters={filters}
        onChange={setFilters}
        onReset={handleReset}
      />

      {/* Loading State */}
      {isLoading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

          <p className="mt-4 text-sm font-medium text-slate-600">
            Loading booking records...
          </p>
        </div>
      ) : bookingList.length === 0 ? (

        /* Empty State */
        <EmptyState
          title="No bookings found"
          description="No bookings match your current search or filters."
        />

      ) : (

        /* Booking Table */
        <BookingTable
          bookings={bookingList}
          loading={isLoading}
          onView={(booking) => {
            navigate(`/admin/bookings/${booking.id}`);
          }}
        />

      )}

    </div>
  );
}

export default BookingsPage;
