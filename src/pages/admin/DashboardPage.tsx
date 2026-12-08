
import { useNavigate } from "react-router-dom";

import StatCard from "../../features/dashboard/components/StatCard";
import BookingChart from "../../features/dashboard/components/BookingChart";
import RecentBookings from "../../features/dashboard/components/RecentBookings";
import DashboardQuickActions from "../../features/dashboard/components/DashboardQuickActions";

import { useDashboardStats } from "../../features/dashboard/hooks/useDashboardStats";
import useBookings from "../../features/bookings/hooks/useBookings";

function DashboardPage() {
  const navigate = useNavigate();

  const {
    stats,
    chartData,
    isLoading: statsLoading,
  } = useDashboardStats();

  const {
    bookings,
    isLoading: bookingsLoading,
  } = useBookings({
    search: "",
    status: "",
    startDate: "",
    endDate: "",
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

      {/* Statistics */}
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

      {/* Booking Chart */}
      <BookingChart
        data={chartData ?? []}
        loading={statsLoading}
      />

      {/* Quick Actions */}
      <DashboardQuickActions
        onNavigate={handleNavigate}
      />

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
