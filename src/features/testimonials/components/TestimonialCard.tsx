
import { MapPin, Quote, Star } from "lucide-react";

import type { Testimonial } from "../types/testimonial.types";
import TestimonialStatusBadge from "./TestimonialStatusBadge";

interface TestimonialCardProps {
  testimonial: Testimonial;
  showStatus?: boolean;
  showActions?: boolean;
  onEdit?: (testimonial: Testimonial) => void;
  onDelete?: (testimonial: Testimonial) => void;
  className?: string;
}

export default function TestimonialCard({
  testimonial,
  showStatus = false,
  showActions = false,
  onEdit,
  onDelete,
  className = "",
}: TestimonialCardProps) {
  const rating = Math.min(
    5,
    Math.max(0, testimonial.rating)
  );

  const formattedDate = testimonial.createdAt
    ? new Date(testimonial.createdAt).toLocaleDateString(
        undefined,
        {
          year: "numeric",
          month: "short",
          day: "numeric",
        }
      )
    : "";

  return (
    <article
      className={[
        "flex h-full flex-col rounded-2xl border border-slate-200",
        "bg-white p-6 shadow-sm transition-shadow hover:shadow-md",
        "dark:border-slate-700 dark:bg-slate-900",
        className,
      ].join(" ")}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <Quote
          size={28}
          className="shrink-0 text-[#367F91]"
          aria-hidden="true"
        />

        {showStatus && (
          <TestimonialStatusBadge status={testimonial.status} />
        )}
      </div>

      <div
        className="mb-4 flex items-center gap-1"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={16}
            className={
              index < rating
                ? "fill-amber-400 text-amber-400"
                : "text-slate-300 dark:text-slate-600"
            }
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="flex-1 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">
        {testimonial.message}
      </p>

      {testimonial.tourName && (
        <p className="mt-4 text-sm font-semibold text-[#367F91]">
          Tour: {testimonial.tourName}
        </p>
      )}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-700">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-900 dark:text-white">
            {testimonial.customerName}
          </h3>

          {testimonial.customerLocation && (
            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <MapPin size={13} aria-hidden="true" />
              {testimonial.customerLocation}
            </p>
          )}

          {formattedDate && (
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              {formattedDate}
            </p>
          )}
        </div>

        {showActions && (
          <div className="flex shrink-0 items-center gap-2">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(testimonial)}
                disabled={testimonial.status === "approved"}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-[#367F91] transition hover:bg-[#367F91]/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Edit
              </button>
            )}

            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(testimonial)}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:hover:bg-rose-500/10"
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>

      {testimonial.status === "rejected" &&
        testimonial.rejectionReason && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 dark:border-rose-500/20 dark:bg-rose-500/5">
            <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
              Review feedback
            </p>
            <p className="mt-1 text-sm text-rose-700 dark:text-rose-300">
              {testimonial.rejectionReason}
            </p>
          </div>
        )}
    </article>
  );
}
