
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import StatCard from "../../features/dashboard/components/StatCard";
import BookingChart from "../../features/dashboard/components/BookingChart";
import RecentBookings from "../../features/dashboard/components/RecentBookings";
import DashboardQuickActions from "../../features/dashboard/components/DashboardQuickActions";

import { useDashboardStats } from "../../features/dashboard/hooks/useDashboardStats";
import useBookings from "../../features/bookings/hooks/useBookings";

import type { DashboardDateFilters } from "../../features/dashboard/types/dashboard.types";

function DashboardPage() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filters: DashboardDateFilters | undefined =
    startDate && endDate
      ? {
          startDate,
          endDate,
        }
      : undefined;

  const isDateRangeInvalid = Boolean(
    startDate && endDate && startDate > endDate,
  );

  const {
    stats,
    chartData,
    upcomingDepartures,
    topPackages,
    isLoading: statsLoading,
    isError: statsError,
    statsError: statsErrorDetails,
  } = useDashboardStats(
    isDateRangeInvalid ? undefined : filters,
  );

  const {
    bookings,
    isLoading: bookingsLoading,
  } = useBookings({
    search: "",
    status: "",
    startDate: filters?.startDate ?? "",
    endDate: filters?.endDate ?? "",
  });

  const handleViewBooking = (bookingId: string) => {
    navigate(`/admin/bookings/${bookingId}`);
  };

  const handleViewAllBookings = () => {
    navigate("/admin/bookings");
  };

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  const handleClearFilters = () => {
    setStartDate("");
    setEndDate("");
  };

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("en-PK", {
      maximumFractionDigits: 2,
    }).format(amount);

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return new Intl.DateTimeFormat("en-PK", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsedDate);
  };

  const financialRows = [
    {
      title: "Total Quoted Booking Value",
      amounts: stats?.financials.totalQuotedBookingValue,
    },
    {
      title: "Pending Booking Value",
      amounts: stats?.financials.pendingBookingValue,
    },
    {
      title: "Approved Booking Value",
      amounts: stats?.financials.approvedBookingValue,
    },
    {
      title: "Cancelled Booking Value",
      amounts: stats?.financials.cancelledBookingValue,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Dashboard Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Welcome to your TourFlow administration dashboard.
        </p>
      </div>

      {/* Date Filters */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Dashboard Date Filter
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Filter booking statistics, financial values, monthly trends,
            and recent bookings by booking creation date.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label
              htmlFor="dashboard-start-date"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Start Date
            </label>

            <input
              id="dashboard-start-date"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex-1">
            <label
              htmlFor="dashboard-end-date"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              End Date
            </label>

            <input
              id="dashboard-end-date"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="button"
            onClick={handleClearFilters}
            disabled={!startDate && !endDate}
            className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear Filters
          </button>
        </div>

        {isDateRangeInvalid && (
          <p className="mt-3 text-sm text-red-600">
            Start date cannot be later than end date.
          </p>
        )}

        {Boolean(startDate) !== Boolean(endDate) && (
          <p className="mt-3 text-sm text-amber-600">
            Select both dates to apply the date filter.
          </p>
        )}

        {startDate && endDate && !isDateRangeInvalid && (
          <p className="mt-3 text-sm text-slate-500">
            Showing bookings created from {startDate} to {endDate}.
          </p>
        )}
      </section>

      {/* Dashboard Error */}
      {statsError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="font-medium text-red-700">
            Unable to load dashboard statistics.
          </p>

          <p className="mt-1 text-sm text-red-600">
            {statsErrorDetails instanceof Error
              ? statsErrorDetails.message
              : "An unexpected error occurred."}
          </p>
        </div>
      )}

      {/* Booking and Package Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Total Bookings"
          value={stats?.totalBookings ?? 0}
          description="All booking requests"
          color="blue"
          icon={<span>📋</span>}
        />

        <StatCard
          title="Pending Bookings"
          value={stats?.pendingBookings ?? 0}
          description="Awaiting review"
          color="amber"
          icon={<span>⏳</span>}
        />

        <StatCard
          title="Approved Bookings"
          value={stats?.approvedBookings ?? 0}
          description="Confirmed bookings"
          color="green"
          icon={<span>✓</span>}
        />

        <StatCard
          title="Rejected Bookings"
          value={stats?.rejectedBookings ?? 0}
          description="Rejected requests"
          color="red"
          icon={<span>✕</span>}
        />

        <StatCard
          title="Active Packages"
          value={stats?.activePackages ?? 0}
          description="Published tour packages"
          color="teal"
          icon={<span>🏔️</span>}
        />
      </div>

      {/* Customer and Departure Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Registered Customers"
          value={stats?.customers.total ?? 0}
          description="All registered customer accounts"
          color="blue"
          icon={<span>👥</span>}
        />

        <StatCard
          title="Active Customers"
          value={stats?.customers.active ?? 0}
          description="Currently active accounts"
          color="teal"
          icon={<span>✓</span>}
        />

        <StatCard
          title="Customers With Bookings"
          value={stats?.customers.withBookings ?? 0}
          description="Customers with bookings in this date range"
          color="green"
          icon={<span>📊</span>}
        />

        <StatCard
          title="Scheduled Departures"
          value={stats?.totalDepartures ?? 0}
          description="Future scheduled departures"
          color="amber"
          icon={<span>🚌</span>}
        />
      </div>

      {/* Financial Reporting */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Booking Value Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Quoted booking values based on stored booking price snapshots.
            These figures do not represent collected payments or revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {financialRows.map((row) => (
            <div
              key={row.title}
              className="rounded-lg border border-slate-100 bg-slate-50 p-4"
            >
              <h3 className="text-sm font-medium text-slate-600">
                {row.title}
              </h3>

              <div className="mt-3 space-y-2">
                {(["PKR", "USD", "EUR"] as const).map((currency) => (
                  <div
                    key={currency}
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="text-sm font-medium text-slate-500">
                      {currency}
                    </span>

                    <span className="text-sm font-semibold tabular-nums text-slate-900">
                      {row.amounts
                        ? formatAmount(row.amounts[currency])
                        : statsLoading
                          ? "Loading..."
                          : "0"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Monthly Booking Trends */}
      <BookingChart
        data={chartData}
        loading={statsLoading}
      />

      {/* Upcoming Departures and Capacity */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Upcoming Departures
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Future scheduled departures and current seat availability.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/departures")}
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Manage Departures →
          </button>
        </div>

        {statsLoading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading upcoming departures...
          </p>
        ) : upcomingDepartures.length === 0 ? (
          <p className="rounded-lg bg-slate-50 py-8 text-center text-sm text-slate-500">
            No upcoming scheduled departures found.
          </p>
        ) : (
          <div className="space-y-4">
            {upcomingDepartures.map((departure) => (
              <div
                key={departure._id}
                className="rounded-lg border border-slate-200 p-4"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {departure.packageId?.name ?? "Unavailable package"}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {departure.packageId?.destination ?? "Unknown destination"}
                    </p>

                    <p className="mt-2 text-sm text-slate-600">
                      Departure: {formatDate(departure.departureDate)}
                      {departure.endDate &&
                        ` – ${formatDate(departure.endDate)}`}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Scheduled
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">Capacity</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {departure.capacity}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Reserved Seats</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {departure.reservedSeats}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Available Seats</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {departure.remainingSeats}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Availability</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {departure.availabilityPercentage}%
                    </p>
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, departure.availabilityPercentage),
                      )}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Top Performing Packages */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Top Performing Packages
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Ranked by approved booking count. Booking values remain separated
            by currency.
          </p>
        </div>

        {statsLoading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading package performance...
          </p>
        ) : topPackages.length === 0 ? (
          <p className="rounded-lg bg-slate-50 py-8 text-center text-sm text-slate-500">
            No approved package bookings found for this date range.
          </p>
        ) : (
          <div className="space-y-4">
            {topPackages.map((item, index) => (
              <div
                key={item._id}
                className="rounded-lg border border-slate-200 p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                    {index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-900">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {item.destination}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">
                      Approved Bookings
                    </p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {item.approvedBookings}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Travellers
                    </p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {item.travellers}
                    </p>
                  </div>

                  {(["PKR", "USD", "EUR"] as const).map((currency) => (
                    <div key={currency}>
                      <p className="text-xs text-slate-500">
                        {currency} Value
                      </p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {formatAmount(
                          item.approvedBookingValue[currency],
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <DashboardQuickActions onNavigate={handleNavigate} />

      {/* Recent Bookings */}
      <RecentBookings
        bookings={bookings ?? []}
        loading={bookingsLoading}
        onViewAll={handleViewAllBookings}
        onViewBooking={handleViewBooking}
      />
    </div>
  );
}

export default DashboardPage;
