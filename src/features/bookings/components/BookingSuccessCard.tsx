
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
    <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/75 dark:hover:shadow-black/30 sm:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-green-400/10 blur-3xl"
      />

      <div className="relative z-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-green-400/25 bg-green-500/10 shadow-sm dark:border-green-400/20 dark:bg-green-400/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="h-8 w-8 text-green-600 dark:text-green-400"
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
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Booking Request Submitted!
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Thank you for choosing TourFlow. Your booking request has been
            received successfully. Our booking team will review your request
            and contact you with the next steps.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-blue-400/20 bg-blue-500/5 p-5 shadow-sm backdrop-blur-md dark:border-blue-400/20 dark:bg-blue-400/10">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
            Your Booking Reference
          </p>

          <div className="mt-3 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <p className="break-all text-lg font-bold tracking-wide text-slate-900 dark:text-white">
              {reference}
            </p>

            <button
              type="button"
              onClick={() => void copyReference()}
              className="rounded-xl border border-blue-400/25 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300 dark:hover:bg-blue-400/20 dark:focus-visible:ring-offset-slate-900"
            >
              Copy Reference
            </button>
          </div>

          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
            Please keep this reference for future booking enquiries.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-amber-400/25 bg-amber-500/5 p-5 backdrop-blur-md dark:border-amber-400/20 dark:bg-amber-400/10">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-sm shadow-amber-500/30" />

            <h3 className="font-semibold text-amber-800 dark:text-amber-300">
              Booking Status: Pending
            </h3>
          </div>

          <p className="mt-2 text-sm leading-6 text-amber-800 dark:text-amber-200">
            Your reservation is not confirmed yet. Our staff or administrator
            will review your request and update its status.
          </p>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            What happens next?
          </h3>

          <ol className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-xs font-bold text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
                1
              </span>
              <span>Our team receives your booking request.</span>
            </li>

            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-xs font-bold text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
                2
              </span>
              <span>We review the package availability and your details.</span>
            </li>

            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-xs font-bold text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
                3
              </span>
              <span>
                Our team contacts you with confirmation and further
                instructions.
              </span>
            </li>
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/packages"
            className="flex flex-1 items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-200 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            Explore More Packages
          </Link>

          <Link
            to="/"
            className="flex flex-1 items-center justify-center rounded-xl border border-white/70 bg-white/30 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BookingSuccessCard;
