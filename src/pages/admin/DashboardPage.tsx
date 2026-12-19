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
    "rounded-2xl border border-white/80 bg-white/65 p-5 shadow-[0_10px_35px_rgba(20,36,61,0.055)] backdrop-blur-2xl sm:rounded-3xl sm:p-6";

  const innerCardClass =
    "rounded-xl border border-white/90 bg-white/60 p-4 shadow-[0_4px_18px_rgba(20,36,61,0.045)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-md";

  const sectionHeadingClass =
    "text-lg font-extrabold tracking-tight text-[#14243D]";

  const supportingTextClass = "mt-1 text-sm leading-6 text-[#64747D]";

  const smallLabelClass = "text-xs font-semibold text-[#71818B]";

  const valueClass =
    "mt-1 text-lg font-extrabold tabular-nums text-[#14243D]";

  return (
    <div className="min-w-0 space-y-6 sm:space-y-7">
      {/* Dashboard heading */}
      <section className="relative isolate overflow-hidden rounded-2xl border border-white/80 bg-white/65 p-6 shadow-[0_12px_40px_rgba(20,36,61,0.07)] backdrop-blur-2xl sm:rounded-3xl sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#78B5C0]/20 blur-[75px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-1/3 h-56 w-56 rounded-full bg-[#367F91]/10 blur-[70px]"
        />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#367F91]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#246779] sm:text-xs">
              TourFlow Administration
            </p>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#14243D] sm:text-3xl">
            Dashboard
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#53616A] sm:text-base">
            Welcome to your TourFlow administration dashboard. Monitor booking
            activity, package performance, customers, and upcoming departures
            from one workspace.
          </p>

          <div
            aria-hidden="true"
            className="mt-5 h-1 w-16 rounded-full bg-linear-to-r from-[#367F91] to-[#78B5C0]"
          />
        </div>
      </section>

      {/* Date filters */}
      <section className={panelClass}>
        <div className="mb-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/15 bg-[#367F91]/10 text-[#246779]">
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

          <p className="mt-4 text-sm leading-6 text-[#64747D]">
            Filter booking statistics, financial values, monthly trends, and
            recent bookings by booking creation date.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div className="min-w-0">
            <label
              htmlFor="dashboard-start-date"
              className="mb-2 block text-sm font-semibold text-[#344955]"
            >
              Start Date
            </label>

            <input
              id="dashboard-start-date"
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(event) => setStartDate(event.target.value)}
              className="h-11 w-full min-w-0 rounded-xl border border-white/90 bg-white/75 px-3 text-sm font-medium text-[#14243D] shadow-sm outline-none backdrop-blur-xl transition placeholder:text-[#71818B] hover:border-[#367F91]/30 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="dashboard-end-date"
              className="mb-2 block text-sm font-semibold text-[#344955]"
            >
              End Date
            </label>

            <input
              id="dashboard-end-date"
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(event) => setEndDate(event.target.value)}
              className="h-11 w-full min-w-0 rounded-xl border border-white/90 bg-white/75 px-3 text-sm font-medium text-[#14243D] shadow-sm outline-none backdrop-blur-xl transition placeholder:text-[#71818B] hover:border-[#367F91]/30 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10"
            />
          </div>

          <button
            type="button"
            onClick={handleClearFilters}
            disabled={!startDate && !endDate}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/90 bg-white/65 px-5 text-sm font-bold text-[#344955] shadow-sm backdrop-blur-xl transition hover:border-[#367F91]/25 hover:bg-[#367F91]/10 hover:text-[#246779] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Clear Filters
          </button>
        </div>

        {isDateRangeInvalid && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50/85 px-4 py-3 text-sm font-medium text-red-700">
            Start date cannot be later than end date.
          </p>
        )}

        {Boolean(startDate) !== Boolean(endDate) && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50/85 px-4 py-3 text-sm font-medium text-amber-800">
            Select both dates to apply the date filter.
          </p>
        )}

        {startDate && endDate && !isDateRangeInvalid && (
          <p className="mt-4 text-sm font-medium text-[#53616A]">
            Showing bookings created from{" "}
            <span className="font-bold text-[#246779]">{startDate}</span> to{" "}
            <span className="font-bold text-[#246779]">{endDate}</span>.
          </p>
        )}
      </section>

      {/* Dashboard error */}
      {statsError && (
        <div className="rounded-2xl border border-red-200/90 bg-red-50/85 p-5 shadow-sm backdrop-blur-xl">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-200 bg-white/70 text-red-600">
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
              <p className="font-bold text-red-800">
                Unable to load dashboard statistics.
              </p>
              <p className="mt-1 text-sm leading-6 text-red-700">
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
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/15 bg-[#367F91]/10 text-[#246779]">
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

          <p className="mt-4 text-sm leading-6 text-[#64747D]">
            Quoted booking values based on stored booking price snapshots.
            These figures do not represent collected payments or revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {financialRows.map((row) => (
            <div key={row.title} className={innerCardClass}>
              <h3 className="text-sm font-bold leading-relaxed text-[#344955]">
                {row.title}
              </h3>

              <div className="mt-4 space-y-3">
                {(["PKR", "USD", "EUR"] as const).map((currency) => (
                  <div
                    key={currency}
                    className="flex items-center justify-between gap-3 border-b border-[#DCE2E3]/80 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-sm font-semibold text-[#71818B]">
                      {currency}
                    </span>

                    <span className="text-sm font-extrabold tabular-nums text-[#14243D]">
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
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 px-4 py-2.5 text-sm font-bold text-[#246779] transition hover:border-[#367F91]/35 hover:bg-[#367F91]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91]"
          >
            Manage Departures
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {statsLoading ? (
          <p className="rounded-xl border border-white/90 bg-white/55 py-8 text-center text-sm font-medium text-[#71818B]">
            Loading upcoming departures...
          </p>
        ) : upcomingDepartures.length === 0 ? (
          <p className="rounded-xl border border-white/90 bg-white/55 py-8 text-center text-sm font-medium text-[#71818B]">
            No upcoming scheduled departures found.
          </p>
        ) : (
          <div className="space-y-4">
            {upcomingDepartures.map((departure) => (
              <div
                key={departure._id}
                className="rounded-2xl border border-white/90 bg-white/55 p-4 shadow-sm backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/20 hover:bg-white/75 hover:shadow-md sm:p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <h3 className="font-bold text-[#14243D]">
                      {departure.packageId?.name ?? "Unavailable package"}
                    </h3>

                    <p className="mt-1 text-sm text-[#64747D]">
                      {departure.packageId?.destination ?? "Unknown destination"}
                    </p>

                    <p className="mt-2 text-sm font-medium text-[#53616A]">
                      Departure: {formatDate(departure.departureDate)}
                      {departure.endDate && ` – ${formatDate(departure.endDate)}`}
                    </p>
                  </div>

                  <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-bold text-emerald-700">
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
                    <p className="mt-1 text-lg font-extrabold tabular-nums text-[#246779]">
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
                  className="mt-4 h-2 overflow-hidden rounded-full border border-white/80 bg-[#DCE2E3]/80"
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
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/15 bg-[#367F91]/10 text-[#246779]">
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

          <p className="mt-4 text-sm leading-6 text-[#64747D]">
            Ranked by approved booking count. Booking values remain separated
            by currency.
          </p>
        </div>

        {statsLoading ? (
          <p className="rounded-xl border border-white/90 bg-white/55 py-8 text-center text-sm font-medium text-[#71818B]">
            Loading package performance...
          </p>
        ) : topPackages.length === 0 ? (
          <p className="rounded-xl border border-white/90 bg-white/55 py-8 text-center text-sm font-medium text-[#71818B]">
            No approved package bookings found for this date range.
          </p>
        ) : (
          <div className="space-y-4">
            {topPackages.map((item, index) => (
              <div
                key={item._id}
                className="rounded-2xl border border-white/90 bg-white/55 p-4 shadow-sm backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/20 hover:bg-white/75 hover:shadow-md sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-sm font-extrabold text-[#246779]">
                    {index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#14243D]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-[#64747D]">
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