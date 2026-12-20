
import apiClient from "../../../services/apiClient";

import type {
  AdminTestimonialList,
  CreateTestimonialPayload,
  PublicTestimonial,
  ReviewTestimonialPayload,
  Testimonial,
  TestimonialApiResponse,
  TestimonialFilters,
  TestimonialPagination,
  TestimonialStats,
  UpdateTestimonialPayload,
} from "../types/testimonial.types";

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function nullableString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

/**
 * Normalize the reduced public testimonial response.
 *
 * The public API intentionally does not return moderation fields
 * such as status, reviewedBy, reviewedAt or updatedAt.
 */
function normalizePublicTestimonial(
  value: unknown
): PublicTestimonial {
  if (!isRecord(value)) {
    throw new Error(
      "Invalid public testimonial data received from the server."
    );
  }

  const testimonialId = value.id ?? value._id;

  if (
    testimonialId === undefined ||
    testimonialId === null ||
    String(testimonialId).trim() === ""
  ) {
    throw new Error(
      "Public testimonial response is missing its ID."
    );
  }

  if (
    typeof value.customerName !== "string" ||
    typeof value.message !== "string" ||
    typeof value.rating !== "number" ||
    typeof value.createdAt !== "string"
  ) {
    throw new Error(
      "Public testimonial response is missing required fields."
    );
  }

  if (
    !Number.isInteger(value.rating) ||
    value.rating < 1 ||
    value.rating > 5
  ) {
    throw new Error(
      "Public testimonial contains an invalid rating."
    );
  }

  return {
    id: String(testimonialId),
    customerName: value.customerName,
    customerLocation: nullableString(
      value.customerLocation
    ),
    message: value.message,
    rating: value.rating,
    tourName: nullableString(value.tourName),
    displayOrder: Number(value.displayOrder ?? 0),
    createdAt: value.createdAt,
  };
}

/**
 * Normalize complete customer/admin testimonial responses.
 */
function normalizeTestimonial(
  value: unknown
): Testimonial {
  if (!isRecord(value)) {
    throw new Error(
      "Invalid testimonial data received from the server."
    );
  }

  const testimonialId = value.id ?? value._id;

  if (
    testimonialId === undefined ||
    testimonialId === null ||
    String(testimonialId).trim() === ""
  ) {
    throw new Error(
      "Testimonial response is missing its ID."
    );
  }

  if (
    typeof value.customerName !== "string" ||
    typeof value.message !== "string" ||
    typeof value.rating !== "number" ||
    typeof value.status !== "string" ||
    typeof value.createdAt !== "string" ||
    typeof value.updatedAt !== "string"
  ) {
    throw new Error(
      "Testimonial response is missing required fields."
    );
  }

  if (
    !["pending", "approved", "rejected"].includes(
      value.status
    )
  ) {
    throw new Error(
      "Testimonial response contains an invalid status."
    );
  }

  const customerId = value.customerId;
  const reviewedBy = value.reviewedBy;

  return {
    id: String(testimonialId),

    customerId:
      customerId === undefined || customerId === null
        ? ""
        : String(
            isRecord(customerId)
              ? customerId._id ?? customerId.id ?? ""
              : customerId
          ),

    customerName: value.customerName,

    customerLocation: nullableString(
      value.customerLocation
    ),

    message: value.message,

    rating: value.rating,

    tourName: nullableString(value.tourName),

    status: value.status as Testimonial["status"],

    reviewedBy:
      reviewedBy === undefined || reviewedBy === null
        ? null
        : String(
            isRecord(reviewedBy)
              ? reviewedBy._id ?? reviewedBy.id ?? ""
              : reviewedBy
          ),

    reviewedAt: nullableString(value.reviewedAt),

    rejectionReason: nullableString(
      value.rejectionReason
    ),

    displayOrder: Number(value.displayOrder ?? 0),

    createdAt: value.createdAt,

    updatedAt: value.updatedAt,
  };
}

function normalizePagination(
  value: unknown
): TestimonialPagination {
  if (!isRecord(value)) {
    throw new Error(
      "Invalid testimonial pagination data received from the server."
    );
  }

  return {
    currentPage: Number(value.currentPage ?? 1),
    totalPages: Number(value.totalPages ?? 0),
    totalItems: Number(value.totalItems ?? 0),

    // Backend currently returns "limit".
    // "itemsPerPage" remains supported for compatibility.
    itemsPerPage: Number(
      value.itemsPerPage ?? value.limit ?? 10
    ),

    hasNextPage: Boolean(value.hasNextPage),
    hasPreviousPage: Boolean(value.hasPreviousPage),
  };
}

function normalizeStats(
  value: unknown
): TestimonialStats {
  if (!isRecord(value)) {
    return {
      total: 0,
      pending: 0,
      approved: 0,
      rejected: 0,
    };
  }

  return {
    total: Number(value.total ?? 0),
    pending: Number(value.pending ?? 0),
    approved: Number(value.approved ?? 0),
    rejected: Number(value.rejected ?? 0),
  };
}

function normalizeAdminList(
  value: unknown
): AdminTestimonialList {
  if (
    !isRecord(value) ||
    !Array.isArray(value.testimonials)
  ) {
    throw new Error(
      "Invalid testimonial list response received from the server."
    );
  }

  return {
    testimonials: value.testimonials.map(
      normalizeTestimonial
    ),

    // Backend returns "statistics", not "stats".
    stats: normalizeStats(
      value.stats ?? value.statistics
    ),

    pagination: normalizePagination(value.pagination),
  };
}

const testimonialService = {
  /**
   * Get publicly approved testimonials.
   * GET /api/testimonials
   */
  async getPublicTestimonials(): Promise<PublicTestimonial[]> {
    const response = await apiClient.get<
      TestimonialApiResponse<unknown>
    >("/testimonials");

    if (!Array.isArray(response.data.data)) {
      throw new Error(
        "Invalid public testimonials response received from the server."
      );
    }

    return response.data.data.map(
      normalizePublicTestimonial
    );
  },

  /**
   * Get the authenticated customer's testimonials.
   * GET /api/testimonials/mine
   */
  async getMyTestimonials(): Promise<Testimonial[]> {
    const response = await apiClient.get<
      TestimonialApiResponse<unknown>
    >("/testimonials/mine");

    if (!Array.isArray(response.data.data)) {
      throw new Error(
        "Invalid customer testimonials response received from the server."
      );
    }

    return response.data.data.map(normalizeTestimonial);
  },

  /**
   * Submit a customer testimonial.
   * POST /api/testimonials
   */
  async createTestimonial(
    payload: CreateTestimonialPayload
  ): Promise<Testimonial> {
    const response = await apiClient.post<
      TestimonialApiResponse<unknown>
    >("/testimonials", payload);

    return normalizeTestimonial(response.data.data);
  },

  /**
   * Update the customer's pending or rejected testimonial.
   * PATCH /api/testimonials/:testimonialId
   */
  async updateMyTestimonial(
    testimonialId: string,
    payload: UpdateTestimonialPayload
  ): Promise<Testimonial> {
    const response = await apiClient.patch<
      TestimonialApiResponse<unknown>
    >(
      `/testimonials/${encodeURIComponent(testimonialId)}`,
      payload
    );

    return normalizeTestimonial(response.data.data);
  },

  /**
   * Delete the customer's pending or rejected testimonial.
   * DELETE /api/testimonials/:testimonialId
   */
  async deleteMyTestimonial(
    testimonialId: string
  ): Promise<void> {
    await apiClient.delete<
      TestimonialApiResponse<null>
    >(
      `/testimonials/${encodeURIComponent(testimonialId)}`
    );
  },

  /**
   * Get testimonials for admin/staff moderation.
   * GET /api/testimonials/admin
   */
  async getAdminTestimonials(
    filters?: TestimonialFilters
  ): Promise<AdminTestimonialList> {
    const response = await apiClient.get<
      TestimonialApiResponse<unknown>
    >("/testimonials/admin", {
      params: filters,
    });

    return normalizeAdminList(response.data.data);
  },

  /**
   * Get one testimonial for moderation.
   * GET /api/testimonials/admin/:testimonialId
   */
  async getTestimonial(
    testimonialId: string
  ): Promise<Testimonial> {
    const response = await apiClient.get<
      TestimonialApiResponse<unknown>
    >(
      `/testimonials/admin/${encodeURIComponent(testimonialId)}`
    );

    return normalizeTestimonial(response.data.data);
  },

  /**
   * Approve or reject a testimonial.
   * PATCH /api/testimonials/admin/:testimonialId/review
   */
  async reviewTestimonial(
    testimonialId: string,
    payload: ReviewTestimonialPayload
  ): Promise<Testimonial> {
    const response = await apiClient.patch<
      TestimonialApiResponse<unknown>
    >(
      `/testimonials/admin/${encodeURIComponent(testimonialId)}/review`,
      payload
    );

    return normalizeTestimonial(response.data.data);
  },

  /**
   * Delete a testimonial as admin/staff.
   * DELETE /api/testimonials/admin/:testimonialId
   */
  async deleteTestimonial(
    testimonialId: string
  ): Promise<void> {
    await apiClient.delete<
      TestimonialApiResponse<null>
    >(
      `/testimonials/admin/${encodeURIComponent(testimonialId)}`
    );
  },
};

export default testimonialService;
