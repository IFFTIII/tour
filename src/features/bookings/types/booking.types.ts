
export type BookingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled";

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
  departureId: string;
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

  departureId: string;
  departureDate: string;
  endDate?: string;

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

  cancellationReason?: string;
  cancelledAt?: string;
  cancelledBy?: string | {
    id?: string;
    _id?: string;
    name?: string;
    email?: string;
  };
}

export interface BookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

export interface BookingPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface BookingListResponse {
  success: boolean;
  message?: string;
  data: Booking[];
  pagination?: BookingPagination;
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
  cancelled: number;
}

export interface BookingStatsResponse {
  success: boolean;
  message?: string;
  data: BookingStats;
}
