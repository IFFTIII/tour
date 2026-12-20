
export type TestimonialStatus =
  | "pending"
  | "approved"
  | "rejected";

/**
 * Complete testimonial returned by customer and admin endpoints.
 */
export interface Testimonial {
  id: string;
  customerId: string;
  customerName: string;
  customerLocation: string | null;
  message: string;
  rating: number;
  tourName: string | null;
  status: TestimonialStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  rejectionReason: string | null;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Reduced testimonial returned by the public endpoint.
 * Moderation and customer-identification fields are intentionally excluded.
 */
export interface PublicTestimonial {
  id: string;
  customerName: string;
  customerLocation: string | null;
  message: string;
  rating: number;
  tourName: string | null;
  displayOrder: number;
  createdAt: string;
}

export interface CreateTestimonialPayload {
  message: string;
  rating: number;
  customerLocation?: string;
  tourName?: string;
}

export interface UpdateTestimonialPayload {
  message?: string;
  rating?: number;
  customerLocation?: string | null;
  tourName?: string | null;
}

export interface ReviewTestimonialPayload {
  status: "approved" | "rejected";
  rejectionReason?: string;
  displayOrder?: number;
}

export interface TestimonialFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: TestimonialStatus;
  sortBy?:
    | "createdAt"
    | "customerName"
    | "rating"
    | "displayOrder";
  sortOrder?: "asc" | "desc";
}

export interface TestimonialPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface TestimonialStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export interface AdminTestimonialList {
  testimonials: Testimonial[];
  stats: TestimonialStats;
  pagination: TestimonialPagination;
}

export interface TestimonialApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
