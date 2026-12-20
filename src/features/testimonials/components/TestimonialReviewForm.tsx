
import { useEffect, useState, type FormEvent } from "react";

import type {
  ReviewTestimonialPayload,
  Testimonial,
} from "../types/testimonial.types";

interface TestimonialReviewFormProps {
  testimonial: Testimonial;
  onSubmit: (
    payload: ReviewTestimonialPayload
  ) => Promise<void>;
  onCancel?: () => void;
  submitting?: boolean;
}

export default function TestimonialReviewForm({
  testimonial,
  onSubmit,
  onCancel,
  submitting = false,
}: TestimonialReviewFormProps) {
  const [status, setStatus] = useState<
    "approved" | "rejected"
  >(
    testimonial.status === "rejected"
      ? "rejected"
      : "approved"
  );

  const [rejectionReason, setRejectionReason] = useState(
    testimonial.rejectionReason ?? ""
  );

  const [error, setError] = useState("");

  useEffect(() => {
    setStatus(
      testimonial.status === "rejected"
        ? "rejected"
        : "approved"
    );

    setRejectionReason(
      testimonial.rejectionReason ?? ""
    );

    setError("");
  }, [testimonial]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    if (
      status === "rejected" &&
      !rejectionReason.trim()
    ) {
      setError(
        "Please provide a reason when rejecting a review."
      );
      return;
    }

    try {
      await onSubmit({
        status,
        ...(status === "rejected"
          ? { rejectionReason: rejectionReason.trim() }
          : {}),
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update the review."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Review Moderation
        </h3>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Choose whether this customer review should be published.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label
          className={[
            "flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition",
            status === "approved"
              ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10"
              : "border-slate-200 dark:border-slate-700",
          ].join(" ")}
        >
          <input
            type="radio"
            name="testimonial-status"
            value="approved"
            checked={status === "approved"}
            onChange={() => setStatus("approved")}
            disabled={submitting}
            className="accent-emerald-600"
          />

          <div>
            <p className="font-semibold text-emerald-700 dark:text-emerald-300">
              Approve
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Publish on the homepage
            </p>
          </div>
        </label>

        <label
          className={[
            "flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition",
            status === "rejected"
              ? "border-rose-500 bg-rose-50 dark:bg-rose-500/10"
              : "border-slate-200 dark:border-slate-700",
          ].join(" ")}
        >
          <input
            type="radio"
            name="testimonial-status"
            value="rejected"
            checked={status === "rejected"}
            onChange={() => setStatus("rejected")}
            disabled={submitting}
            className="accent-rose-600"
          />

          <div>
            <p className="font-semibold text-rose-700 dark:text-rose-300">
              Reject
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Keep it off the homepage
            </p>
          </div>
        </label>
      </div>

      {status === "rejected" && (
        <div>
          <label
            htmlFor="testimonial-rejection-reason"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Rejection Reason *
          </label>

          <textarea
            id="testimonial-rejection-reason"
            value={rejectionReason}
            onChange={(event) =>
              setRejectionReason(event.target.value)
            }
            rows={3}
            maxLength={500}
            required
            disabled={submitting}
            placeholder="Explain why this review cannot be published..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#367F91] focus:ring-2 focus:ring-[#367F91]/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-rose-600">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-[#367F91] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2d6c7b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Saving..." : "Save Decision"}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
