
import { Link } from "react-router-dom";

interface BookingSuccessCardProps {
  reference: string;
}

function BookingSuccessCard({
  reference,
}: BookingSuccessCardProps) {
  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(reference);
    } catch (error) {
      console.error("Unable to copy booking reference:", error);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="h-8 w-8 text-green-600"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m5 12 4 4L19 6"
          />
        </svg>
      </div>

      <div className="mt-6 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Booking Request Submitted!
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Thank you for choosing TourFlow. Your booking request has been
          received successfully. Our booking team will review your request
          and contact you with the next steps.
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-blue-700">
          Your Booking Reference
        </p>

        <div className="mt-3 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <p className="break-all text-lg font-bold tracking-wide text-slate-900">
            {reference}
          </p>

          <button
            type="button"
            onClick={() => void copyReference()}
            className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            Copy Reference
          </button>
        </div>

        <p className="mt-3 text-center text-xs text-slate-500">
          Please keep this reference for future booking enquiries.
        </p>
      </div>

      <div className="mt-8 rounded-xl bg-amber-50 p-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />

          <h3 className="font-semibold text-amber-800">
            Booking Status: Pending
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-amber-800">
          Your reservation is not confirmed yet. Our staff or administrator
          will review your request and update its status.
        </p>
      </div>

      <div className="mt-8">
        <h3 className="font-semibold text-slate-900">
          What happens next?
        </h3>

        <ol className="mt-4 space-y-3 text-sm text-slate-600">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
              1
            </span>
            Our team receives your booking request.
          </li>

          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
              2
            </span>
            We review the package availability and your details.
          </li>

          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
              3
            </span>
            Our team contacts you with confirmation and further instructions.
          </li>
        </ol>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/packages"
          className="flex flex-1 items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Explore More Packages
        </Link>

        <Link
          to="/"
          className="flex flex-1 items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default BookingSuccessCard;
