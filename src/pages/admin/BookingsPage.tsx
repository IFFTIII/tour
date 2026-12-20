
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw } from "lucide-react";

import EmptyState from "../../components/feedback/EmptyState";
import AdminPageHeader from "../../layouts/AdminPageHeader";

import Button from "../../components/ui/Button";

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

  const handleStatusChange = (status: StatusFilter) => {
    setFilters((previous) => ({
      ...previous,
      status: status === "All" ? "" : status,
    }));
  };

  const handleReset = () => {
    setFilters({
      search: "",
      status: "",
      startDate: "",
      endDate: "",
    });
  };

  const handleRetry = () => {
    void refetch();
  };

  if (isError) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Booking Management"
          description="Review and manage customer booking requests."
        />

        <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 p-4 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172A40]/70 dark:shadow-black/20">
          <EmptyState
            title="Unable to load bookings"
            description={
              error instanceof Error
                ? error.message
                : "Please try again to retrieve booking records."
            }
            action={
              <Button
                type="button"
                onClick={handleRetry}
                disabled={isLoading}
              >
                <span className="inline-flex items-center gap-2">
                  <RefreshCw
                    size={16}
                    className={isLoading ? "animate-spin" : ""}
                  />
                  Try Again
                </span>
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Booking Management"
        description="Review and manage customer booking requests."
      />

      {/* Booking Status Tabs */}
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/50 p-3 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl transition-colors dark:border-white/10 dark:bg-[#172A40]/70 dark:shadow-black/20">
        <StatusTabs
          activeStatus={filters.status || "All"}
          counts={counts}
          onChange={handleStatusChange}
        />
      </div>

      {/* Search and Filters */}
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/50 p-3 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl transition-colors dark:border-white/10 dark:bg-[#172A40]/70 dark:shadow-black/20">
        <BookingFilters
          filters={filters}
          onChange={setFilters}
          onReset={handleReset}
        />
      </div>

      {/* Loading and Booking Results */}
      {isLoading ? (
        <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 p-12 text-center shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-colors dark:border-white/10 dark:bg-[#172A40]/70 dark:shadow-black/20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#78B5C0]/15 blur-3xl"
          />

          <div className="relative z-10">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#D6E0E7] border-t-[#367F91] dark:border-white/10 dark:border-t-[#78B5C0]" />

            <p className="mt-4 text-sm font-semibold text-[#53616A] dark:text-slate-300">
              Loading booking records...
            </p>
          </div>
        </div>
      ) : bookingList.length === 0 ? (
        <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 p-4 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-colors dark:border-white/10 dark:bg-[#172A40]/70 dark:shadow-black/20">
          <EmptyState
            title="No bookings found"
            description="No bookings match your current search or filters."
          />
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 p-3 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-colors dark:border-white/10 dark:bg-[#172A40]/70 dark:shadow-black/20">
          <BookingTable
            bookings={bookingList}
            loading={isLoading}
            onView={(booking) => {
              navigate(`/admin/bookings/${booking.id}`);
            }}
          />
        </div>
      )}
    </div>
  );
}

export default BookingsPage;
