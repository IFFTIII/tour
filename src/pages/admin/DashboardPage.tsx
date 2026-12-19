import { useState } from "react";
import { useNavigate } from "react-router-dom";

import StatCard from "../../features/dashboard/components/StatCard";
import BookingChart from "../../features/dashboard/components/BookingChart";
import RecentBookings from "../../features/dashboard/components/RecentBookings";
import DashboardQuickActions from "../../features/dashboard/components/DashboardQuickActions";

import { useDashboardStats } from "../../features/dashboard/hooks/useDashboardStats";
import useBookings from "../../features/bookings/hooks/useBookings";

import type { DashboardDateFilters } from "../../features/dashboard/types/dashboard.types";

import AdminPageHeader from "../../layouts/AdminPageHeader";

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
  } = useDashboardStats(isDateRangeInvalid ? undefined : filters);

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

  const panelClass =
    "rounded-2xl border border-white/85 bg-white/65 p-5 shadow-[0_10px_35px_rgba(20,36,61,0.055)] backdrop-blur-2xl transition-colors duration-200 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_10px_35px_rgba(0,0,0,0.2)] sm:rounded-3xl sm:p-6";

  const innerCardClass =
    "rounded-xl border border-white/90 bg-white/65 p-4 shadow-[0_4px_18px_rgba(20,36,61,0.045)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#367F91]/20 hover:bg-white/85 hover:shadow-md dark:border-white/10 dark:bg-slate-800/65 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-800/90 dark:hover:shadow-black/20";

  const sectionHeadingClass =
    "text-lg font-extrabold tracking-tight text-[#14243D] dark:text-slate-100";

  const supportingTextClass =
    "mt-1 text-sm leading-6 text-[#64747D] dark:text-slate-400";

  const smallLabelClass =
    "text-xs font-semibold text-[#71818B] dark:text-slate-400";

  const valueClass =
    "mt-1 text-lg font-extrabold tabular-nums text-[#14243D] dark:text-slate-100";

  const inputClass =
    "h-11 w-full min-w-0 rounded-xl border border-white/90 bg-white/75 px-3 text-sm font-medium text-[#14243D] shadow-sm outline-none backdrop-blur-xl transition placeholder:text-[#71818B] hover:border-[#367F91]/30 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-[#78B5C0]/40 dark:focus:border-[#78B5C0] dark:focus:ring-[#78B5C0]/15";

  const emptyStateClass =
    "rounded-xl border border-white/90 bg-white/65 py-8 text-center text-sm font-medium text-[#71818B] dark:border-white/10 dark:bg-slate-800/60 dark:text-slate-400";

  return (
    <div className="min-w-0 space-y-6 bg-transparent sm:space-y-7">
      {/* Dashboard heading */}
      <AdminPageHeader
        title="Dashboard"
        description="Welcome to your TourFlow administration dashboard. Monitor booking activity, package performance, customers, and upcoming departures from one workspace."
      />

      {/* Date filters */}
      <section className={panelClass}>
        <div className="mb-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-[#246779] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 11h18" />
              </svg>
            </div>

            <div className="min-w-0">
              <h2 className={sectionHeadingClass}>
                Dashboard Date Filter
              </h2>
              <p className={supportingTextClass}>
                Filter dashboard reports by booking creation date.
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-[#64747D] dark:text-slate-400">
            Filter booking statistics, financial values, monthly trends, and
            recent bookings by booking creation date.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div className="min-w-0">
            <label
              htmlFor="dashboard-start-date"
              className="mb-2 block text-sm font-bold text-[#344955] dark:text-slate-300"
            >
              Start Date
            </label>

            <input
              id="dashboard-start-date"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
              className={inputClass}
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="dashboard-end-date"
              className="mb-2 block text-sm font-bold text-[#344955] dark:text-slate-300"
            >
              End Date
            </label>

            <input
              id="dashboard-end-date"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
              className={inputClass}
            />
          </div>

          <button
            type="button"
            onClick={handleClearFilters}
            disabled={!startDate && !endDate}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/90 bg-white/65 px-5 text-sm font-bold text-[#344955] shadow-sm backdrop-blur-xl transition hover:border-[#367F91]/25 hover:bg-[#367F91]/10 hover:text-[#246779] disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-slate-800/65 dark:text-slate-300 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#367F91]/20 dark:hover:text-[#9BD4DE]"
          >
            Clear Filters
          </button>
        </div>

        {isDateRangeInvalid && (
          <p className="mt-4 rounded-xl border border-rose-200/90 bg-rose-50/85 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300">
            Start date cannot be later than end date.
          </p>
        )}

        {Boolean(startDate) !== Boolean(endDate) && (
          <p className="mt-4 rounded-xl border border-[#A77E5A]/25 bg-[#A77E5A]/10 px-4 py-3 text-sm font-semibold text-[#805B3E] dark:border-amber-300/20 dark:bg-amber-950/30 dark:text-amber-300">
            Select both dates to apply the date filter.
          </p>
        )}

        {startDate && endDate && !isDateRangeInvalid && (
          <p className="mt-4 text-sm font-medium text-[#53616A] dark:text-slate-400">
            Showing bookings created from{" "}
            <span className="font-extrabold text-[#246779] dark:text-[#9BD4DE]">
              {startDate}
            </span>{" "}
            to{" "}
            <span className="font-extrabold text-[#246779] dark:text-[#9BD4DE]">
              {endDate}
            </span>.
          </p>
        )}
      </section>

      {/* Dashboard error */}
      {statsError && (
        <div className="rounded-2xl border border-rose-200/90 bg-rose-50/85 p-5 shadow-sm backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-950/40">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-white/80 text-rose-600 dark:border-rose-400/20 dark:bg-rose-900/40 dark:text-rose-300">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="font-extrabold text-rose-800 dark:text-rose-300">
                Unable to load dashboard statistics.
              </p>
              <p className="mt-1 text-sm leading-6 text-rose-700 dark:text-rose-400">
                {statsErrorDetails instanceof Error
                  ? statsErrorDetails.message
                  : "An unexpected error occurred."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Booking and package statistics */}
      <section>
        <div className="mb-4">
          <h2 className={sectionHeadingClass}>
            Booking &amp; Package Statistics
          </h2>
          <p className={supportingTextClass}>
            An overview of booking activity and package availability.
          </p>
        </div>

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
      </section>

      {/* Customer and departure statistics */}
      <section>
        <div className="mb-4">
          <h2 className={sectionHeadingClass}>
            Customers &amp; Departures
          </h2>
          <p className={supportingTextClass}>
            Customer account activity and scheduled tour departures.
          </p>
        </div>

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
      </section>

      {/* Financial reporting */}
      <section className={panelClass}>
        <div className="mb-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-[#246779] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>

            <div className="min-w-0">
              <h2 className={sectionHeadingClass}>
                Booking Value Overview
              </h2>
              <p className={supportingTextClass}>
                Financial summary across booking statuses.
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-[#64747D] dark:text-slate-400">
            Quoted booking values based on stored booking price snapshots.
            These figures do not represent collected payments or revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {financialRows.map((row) => (
            <div key={row.title} className={innerCardClass}>
              <h3 className="text-sm font-extrabold leading-relaxed text-[#344955] dark:text-slate-200">
                {row.title}
              </h3>

              <div className="mt-4 space-y-3">
                {(["PKR", "USD", "EUR"] as const).map((currency) => (
                  <div
                    key={currency}
                    className="flex items-center justify-between gap-3 border-b border-[#DCE2E3]/80 pb-2 last:border-0 last:pb-0 dark:border-white/10"
                  >
                    <span className="text-sm font-semibold text-[#71818B] dark:text-slate-400">
                      {currency}
                    </span>

                    <span className="text-sm font-extrabold tabular-nums text-[#14243D] dark:text-slate-100">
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

      {/* Monthly booking trends */}
      <BookingChart data={chartData} loading={statsLoading} />

      {/* Upcoming departures and capacity */}
      <section className={panelClass}>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className={sectionHeadingClass}>
              Upcoming Departures
            </h2>
            <p className={supportingTextClass}>
              Future scheduled departures and current seat availability.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/departures")}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-[#367F91]/25 bg-[#367F91]/10 px-4 py-2.5 text-sm font-extrabold text-[#246779] transition hover:border-[#367F91]/40 hover:bg-[#367F91]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE] dark:hover:border-[#78B5C0]/40 dark:hover:bg-[#367F91]/30 dark:focus-visible:ring-[#78B5C0]"
          >
            Manage Departures
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {statsLoading ? (
          <p className={emptyStateClass}>
            Loading upcoming departures...
          </p>
        ) : upcomingDepartures.length === 0 ? (
          <p className={emptyStateClass}>
            No upcoming scheduled departures found.
          </p>
        ) : (
          <div className="space-y-4">
            {upcomingDepartures.map((departure) => (
              <div
                key={departure._id}
                className="rounded-2xl border border-white/90 bg-white/65 p-4 shadow-sm backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/25 hover:bg-white/85 hover:shadow-md dark:border-white/10 dark:bg-slate-800/60 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-800/85 dark:hover:shadow-black/20 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-[#14243D] dark:text-slate-100">
                      {departure.packageId?.name ?? "Unavailable package"}
                    </h3>

                    <p className="mt-1 text-sm text-[#64747D] dark:text-slate-400">
                      {departure.packageId?.destination ?? "Unknown destination"}
                    </p>

                    <p className="mt-2 text-sm font-medium text-[#53616A] dark:text-slate-300">
                      Departure: {formatDate(departure.departureDate)}
                      {departure.endDate && ` – ${formatDate(departure.endDate)}`}
                    </p>
                  </div>

                  <span className="w-fit rounded-full border border-[#367F91]/25 bg-[#367F91]/10 px-3 py-1 text-xs font-extrabold text-[#246779] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
                    Scheduled
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <p className={smallLabelClass}>Capacity</p>
                    <p className={valueClass}>{departure.capacity}</p>
                  </div>

                  <div>
                    <p className={smallLabelClass}>Reserved Seats</p>
                    <p className={valueClass}>{departure.reservedSeats}</p>
                  </div>

                  <div>
                    <p className={smallLabelClass}>Available Seats</p>
                    <p className="mt-1 text-lg font-extrabold tabular-nums text-[#246779] dark:text-[#9BD4DE]">
                      {departure.remainingSeats}
                    </p>
                  </div>

                  <div>
                    <p className={smallLabelClass}>Availability</p>
                    <p className={valueClass}>
                      {departure.availabilityPercentage}%
                    </p>
                  </div>
                </div>

                <div
                  className="mt-4 h-2 overflow-hidden rounded-full border border-white/90 bg-[#DCE2E3]/80 dark:border-white/10 dark:bg-slate-700/80"
                  role="progressbar"
                  aria-label="Departure seat availability"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.min(
                    100,
                    Math.max(0, departure.availabilityPercentage),
                  )}
                >
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#367F91] to-[#78B5C0] transition-all"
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

      {/* Top performing packages */}
      <section className={panelClass}>
        <div className="mb-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-[#246779] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 3v18h18" />
                <path d="m7 14 4-4 4 4 6-7" />
              </svg>
            </div>

            <div className="min-w-0">
              <h2 className={sectionHeadingClass}>
                Top Performing Packages
              </h2>

              <p className={supportingTextClass}>
                Package performance and approved booking values.
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-[#64747D] dark:text-slate-400">
            Ranked by approved booking count. Booking values remain separated
            by currency.
          </p>
        </div>

        {statsLoading ? (
          <p className={emptyStateClass}>
            Loading package performance...
          </p>
        ) : topPackages.length === 0 ? (
          <p className={emptyStateClass}>
            No approved package bookings found for this date range.
          </p>
        ) : (
          <div className="space-y-4">
            {topPackages.map((item, index) => (
              <div
                key={item._id}
                className="rounded-2xl border border-white/90 bg-white/65 p-4 shadow-sm backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/25 hover:bg-white/85 hover:shadow-md dark:border-white/10 dark:bg-slate-800/60 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-800/85 dark:hover:shadow-black/20 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/25 bg-[#367F91]/10 text-sm font-extrabold text-[#246779] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
                    {index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-[#14243D] dark:text-slate-100">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-[#64747D] dark:text-slate-400">
                      {item.destination}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <p className={smallLabelClass}>Approved Bookings</p>
                    <p className={valueClass}>{item.approvedBookings}</p>
                  </div>

                  <div>
                    <p className={smallLabelClass}>Travellers</p>
                    <p className={valueClass}>{item.travellers}</p>
                  </div>

                  {(["PKR", "USD", "EUR"] as const).map((currency) => (
                    <div key={currency}>
                      <p className={smallLabelClass}>{currency} Value</p>
                      <p className={valueClass}>
                        {formatAmount(item.approvedBookingValue[currency])}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick actions */}
      <DashboardQuickActions onNavigate={handleNavigate} />

      {/* Recent bookings */}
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