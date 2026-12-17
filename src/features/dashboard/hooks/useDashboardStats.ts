
import { useQuery } from "@tanstack/react-query";

import dashboardService from "../services/dashboardService";

export const dashboardKeys = {
  all: ["dashboard"] as const,
  overview: () => [...dashboardKeys.all, "overview"] as const,
};

export function useDashboardStats() {
  const query = useQuery({
    queryKey: dashboardKeys.overview(),
    queryFn: dashboardService.getDashboardOverview,
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });

  const overview = query.data;

  return {
    stats: overview
      ? {
          totalBookings: overview.bookings.total,
          pendingBookings: overview.bookings.pending,
          approvedBookings: overview.bookings.approved,
          rejectedBookings: overview.bookings.rejected,
          cancelledBookings: overview.bookings.cancelled,
          activePackages: overview.activePackages,
          totalRevenue: overview.approvedBookingRevenue,
        }
      : undefined,

    chartData:
      overview?.monthlyBookings.map((item) => ({
        month: item.month,
        bookings: item.total,
        approved: item.approved,
        cancelled: item.cancelled,
      })) ?? [],

    isLoading: query.isPending,
    isStatsLoading: query.isPending,
    isChartLoading: query.isPending,
    isError: query.isError,
    statsError: query.error,
    chartError: query.error,

    refetch: query.refetch,
  };
}

export default useDashboardStats;
