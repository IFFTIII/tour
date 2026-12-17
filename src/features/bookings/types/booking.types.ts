
export type BookingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled";

export type DepartureNotificationStatus =
  | "pending"
  | "sent"
  | "failed";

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

export interface BookingUserReference {
  id?: string;
  _id?: string;
  name?: string;
  email?: string;
}

export interface DepartureCancellationDetails {
  required: boolean;
  reason?: string;
  markedAt?: string | null;
  markedBy?: string | BookingUserReference | null;
  handledAt?: string | null;
  handledBy?: string | BookingUserReference | null;
  notificationStatus?: DepartureNotificationStatus;
  notificationSentAt?: string | null;
  notificationLastError?: string | null;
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

  reviewedBy?: string | BookingUserReference | null;
  reviewedAt?: string | null;

  cancellationReason?: string;
  cancelledAt?: string;
  cancelledBy?: string | BookingUserReference | null;

  departureCancellation?: DepartureCancellationDetails | null;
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
  departureStartDate?: string;
  departureEndDate?: string;
  page?: number;
  limit?: number;
  sortOrder?: "asc" | "desc";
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
