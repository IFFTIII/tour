
export type BookingStatus =
  | "Pending"
  | "Approved"
  | "Rejected";

export interface BookingFormValues {
  fullName: string;
  email: string;
  phone: string;
  travellers: number;
  specialRequests: string;
  acceptedTerms: boolean;
}

export interface CreateBookingPayload {
  packageId: string;
  departureDate: string;
  fullName: string;
  email: string;
  phone: string;
  travellers: number;
  specialRequests?: string;
}

export interface Booking {
  id: string;
  reference: string;
  packageId: string;
  packageTitle: string;
  departureDate: string;
  fullName: string;
  email: string;
  phone: string;
  travellers: number;
  specialRequests?: string;
  totalPrice: number;
  currency: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  rejectionReason?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export interface BookingListResponse {
  success: boolean;
  message?: string;
  data: Booking[];
}

export interface BookingFilters {
  search: string;
  status: BookingStatus | "";
  startDate: string;
  endDate: string;
}

export interface BookingStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export interface BookingStatsResponse {
  success: boolean;
  data: BookingStats;
}
