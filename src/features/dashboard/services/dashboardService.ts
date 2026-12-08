
import axios from "axios";

import type {
  DashboardChartData,
  DashboardChartResponse,
  DashboardDateFilters,
  DashboardStats,
  DashboardStatsResponse,
} from "../types/dashboard.types";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const dashboardApi = axios.create({
  baseURL: `${API_URL}/dashboard`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const dashboardService = {
  async getDashboardStats(
    filters?: DashboardDateFilters
  ): Promise<DashboardStats> {
    const response = await dashboardApi.get<DashboardStatsResponse>(
      "/stats",
      {
        params: filters,
      }
    );

    return response.data.data;
  },

  async getBookingChart(
    filters?: DashboardDateFilters
  ): Promise<DashboardChartData[]> {
    const response = await dashboardApi.get<DashboardChartResponse>(
      "/bookings-chart",
      {
        params: filters,
      }
    );

    return response.data.data;
  },
};

export default dashboardService;
