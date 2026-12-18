
import { useQuery } from "@tanstack/react-query";

import dashboardService from "../services/dashboardService";

import type { DashboardDateFilters } from "../types/dashboard.types";

export const dashboardKeys = {
  all: ["dashboard"] as const,

  overview: (filters?: DashboardDateFilters) =>
    [
      ...dashboardKeys.all,
      "overview",
      filters?.startDate ?? null,
      filters?.endDate ?? null,
    ] as const,
};

export function useDashboardStats(filters?: DashboardDateFilters) {
  const query = useQuery({
    queryKey: dashboardKeys.overview(filters),
    queryFn: () => dashboardService.getDashboardOverview(filters),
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
          totalDepartures: overview.totalDepartures,
          totalCustomers: overview.totalCustomers,
          customers: overview.customers,
          financials: overview.financials,
        }
      : undefined,

    chartData:
      overview?.monthlyBookings.map((item) => ({
        month: item.month,
        bookings: item.total,
        pending: item.pending,
        approved: item.approved,
        rejected: item.rejected,
        cancelled: item.cancelled,
      })) ?? [],

    recentBookings: overview?.recentBookings ?? [],
    upcomingDepartures: overview?.upcomingDepartures ?? [],
    topPackages: overview?.topPackages ?? [],

    overview,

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
