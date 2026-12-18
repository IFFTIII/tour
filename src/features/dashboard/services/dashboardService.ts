
import axios from "axios";

import type {
  DashboardDateFilters,
  DashboardOverview,
  DashboardResponse,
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
  async getDashboardOverview(
    filters?: DashboardDateFilters,
  ): Promise<DashboardOverview> {
    const response = await dashboardApi.get<DashboardResponse>("/", {
      params: filters
        ? {
            startDate: filters.startDate,
            endDate: filters.endDate,
          }
        : undefined,
    });

    return response.data.data;
  },
};

export default dashboardService;
