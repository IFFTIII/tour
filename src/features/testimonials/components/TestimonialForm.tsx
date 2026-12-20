
import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import type {
  CreateTestimonialPayload,
  Testimonial,
} from "../types/testimonial.types";

interface TestimonialFormProps {
  initialData?: Testimonial | null;
  onSubmit: (
    payload: CreateTestimonialPayload
  ) => Promise<void>;
  onCancel?: () => void;
  submitting?: boolean;
}

export default function TestimonialForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitting = false,
}: TestimonialFormProps) {
  const [message, setMessage] = useState(
    initialData?.message ?? ""
  );

  const [rating, setRating] = useState(
    initialData?.rating ?? 5
  );

  const [customerLocation, setCustomerLocation] =
    useState(initialData?.customerLocation ?? "");

  const [tourName, setTourName] = useState(
    initialData?.tourName ?? ""
  );

  const [error, setError] = useState("");

  useEffect(() => {
    setMessage(initialData?.message ?? "");
    setRating(initialData?.rating ?? 5);
    setCustomerLocation(
      initialData?.customerLocation ?? ""
    );
    setTourName(initialData?.tourName ?? "");
    setError("");
  }, [initialData]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      setError("Please write your review.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setError("Your review must contain at least 10 characters.");
      return;
    }

    if (trimmedMessage.length > 2000) {
      setError("Your review cannot exceed 2000 characters.");
      return;
    }

    if (rating < 1 || rating > 5) {
      setError("Please select a rating between 1 and 5.");
      return;
    }

    try {
      await onSubmit({
        message: trimmedMessage,
        rating,
        customerLocation: customerLocation.trim(),
        tourName: tourName.trim(),
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit your review. Please try again."
      );
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#367F91] focus:ring-2 focus:ring-[#367F91]/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
    >
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {initialData ? "Update Your Review" : "Share Your Experience"}
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Tell us about your travel experience with TourFlow.
          Your review will be visible publicly after approval.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Your Rating
        </label>

        <div className="flex items-center gap-2">
          {Array.from({ length: 5 }, (_, index) => {
            const value = index + 1;

            return (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                disabled={submitting}
                aria-label={`Rate ${value} out of 5`}
                aria-pressed={rating === value}
                className="rounded-md transition hover:scale-110 disabled:cursor-not-allowed"
              >
                <span className="sr-only">
                  {value} star{value > 1 ? "s" : ""}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className={[
                    "h-8 w-8",
                    value <= rating
                      ? "fill-amber-400 text-amber-400"
                      : "fill-none text-slate-300 dark:text-slate-600",
                  ].join(" ")}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2Z" />
                </svg>
              </button>
            );
          })}

          <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            {rating}/5
          </span>
        </div>
      </div>

      <div>
        <label
          htmlFor="testimonial-message"
          className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Your Review *
        </label>

        <textarea
          id="testimonial-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          maxLength={2000}
          required
          disabled={submitting}
          placeholder="Share what you enjoyed about your trip..."
          className={inputClass + " resize-y"}
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {message.length}/2000
        </p>
      </div>

      <div>
        <label
          htmlFor="testimonial-location"
          className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Your Location
        </label>

        <input
          id="testimonial-location"
          type="text"
          value={customerLocation}
          onChange={(event) =>
            setCustomerLocation(event.target.value)
          }
          maxLength={100}
          disabled={submitting}
          placeholder="e.g. Islamabad, Pakistan"
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="testimonial-tour"
          className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Tour or Package
        </label>

        <input
          id="testimonial-tour"
          type="text"
          value={tourName}
          onChange={(event) => setTourName(event.target.value)}
          maxLength={150}
          disabled={submitting}
          placeholder="e.g. Hunza Valley Tour"
          className={inputClass}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
        >
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-[#367F91] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2d6c7b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting
            ? "Submitting..."
            : initialData
              ? "Update Review"
              : "Submit Review"}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
