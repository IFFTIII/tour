
export interface DashboardDateFilters {
  startDate: string;
  endDate: string;
}

export interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  approvedBookings: number;
  rejectedBookings: number;
  activePackages: number;
  totalRevenue: number;
  currency: string;
}

export interface DashboardChartData {
  month: string;
  bookings: number;
  approved: number;
}

export interface DashboardStatsResponse {
  success: boolean;
  message?: string;
  data: DashboardStats;
}

export interface DashboardChartResponse {
  success: boolean;
  message?: string;
  data: DashboardChartData[];
}
