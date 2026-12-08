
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
      className="rounded-xl border border-red-200 bg-red-50 p-4"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700"
        >
          !
        </span>

        <div className="min-w-0 flex-1">
          <h3
            id={headingId}
            className="text-sm font-semibold text-red-800"
          >
            {title}
          </h3>

          <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-red-700">
            {errors.map((error, index) => (
              <li key={`${error.field}-${index}`}>
                <span className="font-medium">{error.field}:</span>{" "}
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
