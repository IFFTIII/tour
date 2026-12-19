
import { useId } from "react";

export interface ValidationIssue {
  field: string;
  message: string;
}

interface ValidationSummaryProps {
  errors: ValidationIssue[];
  title?: string;
}

function ValidationSummary({
  errors,
  title = "Please correct the following errors",
}: ValidationSummaryProps) {
  const headingId = useId();

  if (errors.length === 0) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-labelledby={headingId}
      className="relative overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/65 p-4 shadow-lg shadow-red-900/5 backdrop-blur-2xl"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-red-400/10 blur-3xl" />

      <div className="relative flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-red-400/20 bg-red-100/70 text-sm font-bold text-red-700 shadow-sm"
        >
          !
        </span>

        <div className="min-w-0 flex-1">
          <h3
            id={headingId}
            className="text-sm font-bold text-red-800"
          >
            {title}
          </h3>

          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-6 text-red-700">
            {errors.map((error, index) => (
              <li key={`${error.field}-${index}`}>
                <span className="font-semibold">{error.field}:</span>{" "}
                {error.message}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ValidationSummary;
