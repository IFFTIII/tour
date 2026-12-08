
import { useQuery } from "@tanstack/react-query";

import dashboardService from "../services/dashboardService";

import type {
  DashboardDateFilters,
} from "../types/dashboard.types";

export const dashboardKeys = {
  all: ["dashboard"] as const,

  stats: (filters?: DashboardDateFilters) =>
    [...dashboardKeys.all, "stats", filters] as const,

  chart: (filters?: DashboardDateFilters) =>
    [...dashboardKeys.all, "chart", filters] as const,
};

export function useDashboardStats(
  filters?: DashboardDateFilters
) {
  const statsQuery = useQuery({
    queryKey: dashboardKeys.stats(filters),
    queryFn: () => dashboardService.getDashboardStats(filters),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });

  const chartQuery = useQuery({
    queryKey: dashboardKeys.chart(filters),
    queryFn: () => dashboardService.getBookingChart(filters),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });

  return {
    stats: statsQuery.data,
    chartData: chartQuery.data ?? [],

    isLoading: statsQuery.isPending || chartQuery.isPending,
    isStatsLoading: statsQuery.isPending,
    isChartLoading: chartQuery.isPending,

    isError: statsQuery.isError || chartQuery.isError,
    statsError: statsQuery.error,
    chartError: chartQuery.error,

    refetch: async () => {
      await Promise.all([
        statsQuery.refetch(),
        chartQuery.refetch(),
      ]);
    },
  };
}

export default useDashboardStats;
