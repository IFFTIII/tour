
import type { TestimonialStatus } from "../types/testimonial.types";

interface TestimonialStatusBadgeProps {
  status: TestimonialStatus;
  className?: string;
}

const statusStyles: Record<TestimonialStatus, string> = {
  pending:
    "bg-amber-100 text-amber-800 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20",
  approved:
    "bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20",
  rejected:
    "bg-rose-100 text-rose-800 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/20",
};

export default function TestimonialStatusBadge({
  status,
  className = "",
}: TestimonialStatusBadgeProps) {
  const label =
    status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1",
        "text-xs font-semibold ring-1 ring-inset",
        statusStyles[status],
        className,
      ].join(" ")}
    >
      {label}
    </span>
  );
}
