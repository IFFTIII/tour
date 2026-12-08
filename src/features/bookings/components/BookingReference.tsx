
import { useState } from "react";

interface BookingReferenceProps {
  reference: string;
  label?: string;
}

function BookingReference({
  reference,
  label = "Your Booking Reference",
}: BookingReferenceProps) {
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "copied" | "error"
  >("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
      <p className="text-sm font-medium text-slate-600">{label}</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="break-all text-xl font-bold tracking-wide text-blue-950 sm:text-2xl">
          {reference}
        </p>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {copyStatus === "copied" ? (
            <>
              <span aria-hidden="true">✓</span>
              Copied
            </>
          ) : (
            <>
              <span aria-hidden="true">▢</span>
              Copy Reference
            </>
          )}
        </button>
      </div>

      {copyStatus === "error" && (
        <p className="mt-2 text-xs text-red-600" role="alert">
          Unable to copy automatically. Please select and copy the reference.
        </p>
      )}

      <p className="mt-3 text-xs leading-5 text-slate-600">
        Keep this reference number safe. You can use it when contacting our
        team about your booking.
      </p>
    </section>
  );
}

export default BookingReference;
