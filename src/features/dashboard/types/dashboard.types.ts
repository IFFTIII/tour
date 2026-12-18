
export type DashboardCurrency = "PKR" | "USD" | "EUR";

export type DashboardBookingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled";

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

export interface DashboardCurrencyAmounts {
  PKR: number;
  USD: number;
  EUR: number;
}

export interface DashboardFinancialStats {
  totalQuotedBookingValue: DashboardCurrencyAmounts;
  pendingBookingValue: DashboardCurrencyAmounts;
  approvedBookingValue: DashboardCurrencyAmounts;
  cancelledBookingValue: DashboardCurrencyAmounts;
}

export interface DashboardMonthlyBooking {
  month: string;
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  cancelled: number;
}

export interface DashboardRecentBooking {
  _id: string;
  reference: string;
  fullName: string;
  email: string;
  travellers: number;
  totalPrice: number;
  currency: DashboardCurrency;
  status: DashboardBookingStatus;
  createdAt: string;
  packageId?: {
    _id: string;
    name: string;
    destination: string;
  } | null;
}

export interface DashboardCustomerStats {
  total: number;
  active: number;
  withBookings: number;
}

export interface DashboardUpcomingDeparture {
  _id: string;
  departureDate: string;
  endDate?: string;
  status: "scheduled";
  capacity: number;
  remainingSeats: number;
  reservedSeats: number;
  availabilityPercentage: number;
  packageId: {
    _id: string;
    name: string;
    destination: string;
  } | null;
}

export interface DashboardTopPackage {
  _id: string;
  name: string;
  destination: string;
  approvedBookings: number;
  travellers: number;
  approvedBookingValue: DashboardCurrencyAmounts;
}

export interface DashboardOverview {
  bookings: DashboardBookingStats;
  activePackages: number;
  totalDepartures: number;
  totalCustomers: number;
  customers: DashboardCustomerStats;
  financials: DashboardFinancialStats;
  monthlyBookings: DashboardMonthlyBooking[];
  recentBookings: DashboardRecentBooking[];
  upcomingDepartures: DashboardUpcomingDeparture[];
  topPackages: DashboardTopPackage[];
}

export interface DashboardResponse {
  success: boolean;
  message?: string;
  data: DashboardOverview;
}
