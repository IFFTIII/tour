
export interface DashboardDateFilters {
  startDate: string;
  endDate: string;
}

export interface DashboardBookingStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  cancelled: number;
}

export interface DashboardMonthlyBooking {
  month: string;
  total: number;
  approved: number;
  cancelled: number;
}

export interface DashboardRecentBooking {
  _id: string;
  reference: string;
  fullName: string;
  email: string;
  travellers: number;
  totalPrice: number;
  currency: "PKR" | "USD" | "EUR";
  status: "pending" | "approved" | "rejected" | "cancelled";
  createdAt: Date;
  packageId?: {
    _id: string;
    name: string;
    destination: string;
  } | null;
}

export interface DashboardOverview {
  bookings: DashboardBookingStats;
  activePackages: number;
  totalDepartures: number;
  totalCustomers: number;
  approvedBookingRevenue: number;
  monthlyBookings: DashboardMonthlyBooking[];
  recentBookings: DashboardRecentBooking[];
}

export interface DashboardResponse {
  success: boolean;
  message?: string;
  data: DashboardOverview;
}
