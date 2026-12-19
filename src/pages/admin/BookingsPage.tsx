
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import EmptyState from "../../components/feedback/EmptyState";
import ErrorState from "../../components/feedback/ErrorState";
import AdminPageHeader from "../../layouts/AdminPageHeader";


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

  const bookingList = bookings ?? [];

  // Calculate booking statistics.
  const counts = useMemo(() => {
    return {
      total: bookingList.length,

      pending: bookingList.filter(
        (booking) => booking.status === "pending",
      ).length,

      approved: bookingList.filter(
        (booking) => booking.status === "approved",
      ).length,

      rejected: bookingList.filter(
        (booking) => booking.status === "rejected",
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

  // Handle API errors.
  if (isError) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Booking Management"
          description="Review and manage customer booking requests."
        />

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
      <AdminPageHeader
        title="Booking Management"
        description="Review and manage customer booking requests."
      />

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

      {/* Loading and Booking Results */}
      {isLoading ? (
        <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-12 text-center shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl"
          />

          <div className="relative z-10">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-white/70 border-t-blue-600" />

            <p className="mt-4 text-sm font-medium text-slate-600">
              Loading booking records...
            </p>
          </div>
        </div>
      ) : bookingList.length === 0 ? (
        <EmptyState
          title="No bookings found"
          description="No bookings match your current search or filters."
        />
      ) : (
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
