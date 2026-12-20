
import { useCallback, useEffect, useState } from "react";

import {
  MessageSquare,
  RefreshCw,
  Star,
  ThumbsUp,
  Clock,
  ThumbsDown,
  Trash2,
} from "lucide-react";

import AdminPageHeader from "../../layouts/AdminPageHeader";

import TestimonialCard from "../../features/testimonials/components/TestimonialCard";
import TestimonialFilters from "../../features/testimonials/components/TestimonialFilters";
import TestimonialReviewForm from "../../features/testimonials/components/TestimonialReviewForm";

import testimonialService from "../../features/testimonials/services/testimonialService";

import type {
  AdminTestimonialList,
  ReviewTestimonialPayload,
  Testimonial,
  TestimonialFilters as TestimonialFiltersType,
} from "../../features/testimonials/types/testimonial.types";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;

  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = error.response;

    if (
      typeof response === "object" &&
      response !== null &&
      "data" in response
    ) {
      const data = response.data;

      if (
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
      ) {
        return data.message;
      }
    }
  }

  return "Something went wrong. Please try again.";
}

const initialFilters: TestimonialFiltersType = {
  page: 1,
  limit: 10,
  search: "",
  sortBy: "createdAt",
  sortOrder: "desc",
};

export default function TestimonialsManagementPage() {
  const [filters, setFilters] =
    useState<TestimonialFiltersType>(initialFilters);

  const [result, setResult] =
    useState<AdminTestimonialList | null>(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [selectedTestimonial, setSelectedTestimonial] =
    useState<Testimonial | null>(null);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response =
        await testimonialService.getAdminTestimonials(filters);

      setResult(response);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    void loadTestimonials();
  }, [loadTestimonials]);

  async function handleReview(payload: ReviewTestimonialPayload) {
    if (!selectedTestimonial) return;

    setActionLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      await testimonialService.reviewTestimonial(
        selectedTestimonial.id,
        payload
      );

      setSelectedTestimonial(null);

      setSuccessMessage(
        payload.status === "approved"
          ? "The testimonial has been approved and published."
          : "The testimonial has been rejected."
      );

      await loadTestimonials();
    } catch (err) {
      throw new Error(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDelete(testimonial: Testimonial) {
    const confirmed = window.confirm(
      `Delete the testimonial submitted by ${testimonial.customerName}? This action cannot be undone.`
    );

    if (!confirmed) return;

    setActionLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      await testimonialService.deleteTestimonial(testimonial.id);

      if (selectedTestimonial?.id === testimonial.id) {
        setSelectedTestimonial(null);
      }

      setSuccessMessage("The testimonial has been deleted.");

      await loadTestimonials();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  }

  const stats = result?.stats;

  const statCards = [
    {
      label: "Total Reviews",
      value: stats?.total ?? 0,
      icon: MessageSquare,
      color: "text-[#367F91]",
      background: "bg-[#367F91]/10",
    },
    {
      label: "Pending Reviews",
      value: stats?.pending ?? 0,
      icon: Clock,
      color: "text-amber-600 dark:text-amber-400",
      background: "bg-amber-100 dark:bg-amber-500/10",
    },
    {
      label: "Approved Reviews",
      value: stats?.approved ?? 0,
      icon: ThumbsUp,
      color: "text-emerald-600 dark:text-emerald-400",
      background: "bg-emerald-100 dark:bg-emerald-500/10",
    },
    {
      label: "Rejected Reviews",
      value: stats?.rejected ?? 0,
      icon: ThumbsDown,
      color: "text-rose-600 dark:text-rose-400",
      background: "bg-rose-100 dark:bg-rose-500/10",
    },
  ];

  const testimonials = result?.testimonials ?? [];
  const pagination = result?.pagination;

  return (
    <div className="space-y-8">
      {/* Shared administration page header */}
      <div className="space-y-4">
        <AdminPageHeader
          title="Testimonials Management"
          description="Review customer feedback, approve testimonials for the public homepage, and manage inappropriate submissions."
        />

        {/* Refresh button underneath the header */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => void loadTestimonials()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2d6c7b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* Success message */}
      {successMessage && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
        >
          {successMessage}
        </div>
      )}

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => void loadTestimonials()}
            className="font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>

                  <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.background}`}
                >
                  <Icon size={22} className={item.color} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Search and filters */}
      <TestimonialFilters
        filters={filters}
        onChange={setFilters}
      />

      {/* Selected testimonial review panel */}
      {selectedTestimonial && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Review Customer Testimonial
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Review the submission before making a decision.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedTestimonial(null)}
              disabled={actionLoading}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Close
            </button>
          </div>

          <div className="mb-6 grid gap-5 lg:grid-cols-2">
            <TestimonialCard
              testimonial={selectedTestimonial}
              showStatus
            />

            <TestimonialReviewForm
              testimonial={selectedTestimonial}
              onSubmit={handleReview}
              onCancel={() => setSelectedTestimonial(null)}
              submitting={actionLoading}
            />
          </div>
        </section>
      )}

      {/* Customer testimonials */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Customer Reviews
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Review and manage submitted testimonials.
            </p>
          </div>

          <span className="text-sm text-slate-500 dark:text-slate-400">
            {pagination?.totalItems ?? 0} total reviews
          </span>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
              />
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <Star
              size={38}
              className="mx-auto text-[#367F91]"
            />

            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              No testimonials found
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              There are no reviews matching your current filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="flex flex-col">
                <TestimonialCard
                  testimonial={testimonial}
                  showStatus
                />

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTestimonial(testimonial)}
                    disabled={actionLoading}
                    className="rounded-lg bg-[#367F91] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2d6c7b] disabled:opacity-50"
                  >
                    {testimonial.status === "pending"
                      ? "Review"
                      : "Change Decision"}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleDelete(testimonial)}
                    disabled={actionLoading}
                    className="inline-flex items-center gap-2 rounded-lg border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50 dark:border-rose-500/20 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Page {pagination.currentPage} of {pagination.totalPages}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={!pagination.hasPreviousPage || loading}
              onClick={() =>
                setFilters((current) => ({
                  ...current,
                  page: Math.max(1, (current.page ?? 1) - 1),
                }))
              }
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              Previous
            </button>

            <button
              type="button"
              disabled={!pagination.hasNextPage || loading}
              onClick={() =>
                setFilters((current) => ({
                  ...current,
                  page: (current.page ?? 1) + 1,
                }))
              }
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
