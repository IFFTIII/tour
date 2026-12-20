
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  Plus,
  RefreshCw,
} from "lucide-react";

import TestimonialCard from "../../features/testimonials/components/TestimonialCard";
import TestimonialForm from "../../features/testimonials/components/TestimonialForm";

import testimonialService from "../../features/testimonials/services/testimonialService";

import type {
  CreateTestimonialPayload,
  Testimonial,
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

export default function MyReviewsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingTestimonial, setEditingTestimonial] =
    useState<Testimonial | null>(null);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    setPageError("");

    try {
      const result = await testimonialService.getMyTestimonials();
      setTestimonials(result);
    } catch (error) {
      setPageError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTestimonials();
  }, [loadTestimonials]);

  async function handleSubmit(payload: CreateTestimonialPayload) {
    setSubmitting(true);
    setPageError("");
    setSuccessMessage("");

    try {
      if (editingTestimonial) {
        await testimonialService.updateMyTestimonial(
          editingTestimonial.id,
          payload
        );

        setSuccessMessage(
          "Your review has been updated and submitted for approval."
        );
      } else {
        await testimonialService.createTestimonial(payload);

        setSuccessMessage(
          "Your review has been submitted and is awaiting approval."
        );
      }

      setShowForm(false);
      setEditingTestimonial(null);

      await loadTestimonials();
    } catch (error) {
      throw new Error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  function handleEdit(testimonial: Testimonial) {
    if (testimonial.status === "approved") return;

    setEditingTestimonial(testimonial);
    setShowForm(true);
    setSuccessMessage("");
    setPageError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(testimonial: Testimonial) {
    if (testimonial.status === "approved") return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this review? This action cannot be undone."
    );

    if (!confirmed) return;

    setPageError("");
    setSuccessMessage("");

    try {
      await testimonialService.deleteMyTestimonial(testimonial.id);

      setSuccessMessage("Your review has been deleted.");
      await loadTestimonials();
    } catch (error) {
      setPageError(getErrorMessage(error));
    }
  }

  function handleCancel() {
    setShowForm(false);
    setEditingTestimonial(null);
  }

  const pendingCount = testimonials.filter(
    (item) => item.status === "pending"
  ).length;

  const approvedCount = testimonials.filter(
    (item) => item.status === "approved"
  ).length;

  const rejectedCount = testimonials.filter(
    (item) => item.status === "rejected"
  ).length;

  const statistics = [
    {
      label: "Pending Reviews",
      value: pendingCount,
      color: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Approved Reviews",
      value: approvedCount,
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Rejected Reviews",
      value: rejectedCount,
      color: "text-rose-600 dark:text-rose-400",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#245968] via-[#367F91] to-[#4C8585] p-7 text-white shadow-lg sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-28 h-64 w-64 rounded-full bg-white/5" />

        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Customer Dashboard
          </p>

          <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">
                My Reviews
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Share your travel experiences, manage your submitted
                reviews, and track their approval status.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingTestimonial(null);
                setShowForm((current) => !current);
                setSuccessMessage("");
                setPageError("");
              }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#245968] transition hover:bg-slate-100"
            >
              <Plus size={18} />
              Write a Review
            </button>
          </div>
        </div>
      </section>

      {/* Review statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {statistics.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {item.label}
            </p>

            <p className={`mt-2 text-3xl font-bold ${item.color}`}>
              {loading ? "—" : item.value}
            </p>
          </div>
        ))}
      </section>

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
      {pageError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
        >
          <span>{pageError}</span>

          <button
            type="button"
            onClick={() => void loadTestimonials()}
            className="font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Create / edit form */}
      {showForm && (
        <section>
          <TestimonialForm
            initialData={editingTestimonial}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            submitting={submitting}
          />
        </section>
      )}

      {/* Reviews section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Your Reviews
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage the reviews you have submitted through your account.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadTestimonials()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
              />
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center dark:border-slate-700">
            <MessageSquare
              size={40}
              className="mx-auto text-[#367F91]"
            />

            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              No reviews yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
              You haven't shared your travel experience yet.
              Write your first review to let others know about your journey.
            </p>

            <button
              type="button"
              onClick={() => {
                setEditingTestimonial(null);
                setShowForm(true);
                setSuccessMessage("");
              }}
              className="mt-6 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2d6c7b]"
            >
              Write Your First Review
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                showStatus
                showActions={testimonial.status !== "approved"}
                onEdit={
                  testimonial.status !== "approved"
                    ? handleEdit
                    : undefined
                }
                onDelete={
                  testimonial.status !== "approved"
                    ? handleDelete
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </section>

      <div className="text-center">
        <Link
          to="/"
          className="text-sm font-semibold text-[#367F91] hover:underline"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
