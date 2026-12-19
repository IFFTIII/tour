
import type { Booking } from "../schemas/booking.types";

interface CustomerInfoProps {
  customer: Pick<
    Booking,
    "fullName" | "email" | "phone" | "travellers"
  >;
}

function CustomerInfo({ customer }: CustomerInfoProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/75 dark:hover:shadow-black/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="relative z-10">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Customer Information
        </h3>

        <div className="mt-5 space-y-5">
          <div className="flex items-start gap-3 rounded-xl border border-white/50 bg-white/20 p-3 dark:border-white/10 dark:bg-white/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-sm font-semibold text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300">
              {customer.fullName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Full name
              </p>
              <p className="mt-1 wrap-break-words font-medium text-slate-800 dark:text-slate-100">
                {customer.fullName}
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Email address
            </p>
            <a
              href={`mailto:${customer.email}`}
              className="mt-1 block break-all text-sm font-medium text-blue-600 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
            >
              {customer.email}
            </a>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Phone number
            </p>
            <a
              href={`tel:${customer.phone}`}
              className="mt-1 block break-all font-medium text-slate-800 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-100 dark:hover:text-blue-300"
            >
              {customer.phone}
            </a>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Number of travellers
            </p>
            <p className="mt-1 font-medium text-slate-800 dark:text-slate-100">
              {customer.travellers}{" "}
              {customer.travellers === 1 ? "traveller" : "travellers"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CustomerInfo;
