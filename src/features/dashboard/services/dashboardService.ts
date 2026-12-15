
import axios from "axios";

import type {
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
  async getDashboardOverview(): Promise<DashboardOverview> {
    const response = await dashboardApi.get<DashboardResponse>("/");

    return response.data.data;
  },
};

export default dashboardService;
