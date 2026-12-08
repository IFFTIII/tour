import type { Booking } from "../schemas/booking.types";

interface CustomerInfoProps {
  customer: Pick<
    Booking,
    "fullName" | "email" | "phone" | "travellers"
  >;
}

function CustomerInfo({ customer }: CustomerInfoProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">
        Customer Information
      </h3>

      <div className="mt-5 space-y-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
            {customer.fullName.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Full name
            </p>
            <p className="mt-1 wrap-break-words font-medium text-slate-800">
              {customer.fullName}
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Email address
          </p>
          <a
            href={`mailto:${customer.email}`}
            className="mt-1 block break-all text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            {customer.email}
          </a>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Phone number
          </p>
          <a
            href={`tel:${customer.phone}`}
            className="mt-1 block font-medium text-slate-800 hover:text-blue-700"
          >
            {customer.phone}
          </a>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Number of travellers
          </p>
          <p className="mt-1 font-medium text-slate-800">
            {customer.travellers}{" "}
            {customer.travellers === 1 ? "traveller" : "travellers"}
          </p>
        </div>
      </div>
    </section>
  );
}

export default CustomerInfo;
