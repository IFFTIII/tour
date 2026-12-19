
import { useState } from "react";

import BookingForm, {
  type BookingFormValues,
} from "./BookingForm";

import PriceSummary from "./PriceSummary";

export interface BookingRequest extends BookingFormValues {
  packageId: string;
  packageTitle: string;
  departureDate: string;
  pricePerPerson: number;
  totalPrice: number;
}

interface BookingPanelProps {
  packageId: string;
  packageTitle: string;
  departureDate: string;
  pricePerPerson: number;
  currency?: string;
  serviceFee?: number;
  discount?: number;
  submitting?: boolean;
  onSubmit: (booking: BookingRequest) => void | Promise<void>;
}

function BookingPanel({
  packageId,
  packageTitle,
  departureDate,
  pricePerPerson,
  currency = "PKR",
  serviceFee = 0,
  discount = 0,
  submitting = false,
  onSubmit,
}: BookingPanelProps) {
  const [travellers, setTravellers] = useState(1);

  const handleBookingSubmit = async (values: BookingFormValues) => {
    const subtotal = Math.max(0, pricePerPerson) * values.travellers;
    const safeServiceFee = Math.max(0, serviceFee);
    const safeDiscount = Math.min(
      Math.max(0, discount),
      subtotal + safeServiceFee
    );

    const totalPrice = subtotal + safeServiceFee - safeDiscount;

    const booking: BookingRequest = {
      ...values,
      packageId,
      packageTitle,
      departureDate,
      pricePerPerson,
      totalPrice,
    };

    await onSubmit(booking);
  };

  return (
    <section className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-5">
      {/* Booking Form */}
      <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-700/70 dark:bg-slate-900/45 dark:shadow-black/20 dark:hover:bg-slate-900/60 dark:hover:shadow-black/30 sm:p-6 lg:col-span-3">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl dark:bg-cyan-400/10"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <BookingForm
            onSubmit={handleBookingSubmit}
            onValuesChange={(values) => setTravellers(values.travellers)}
            submitting={submitting}
          />
        </div>
      </div>

      {/* Booking Summary */}
      <div className="min-w-0 space-y-4 lg:sticky lg:top-6 lg:col-span-2">
        <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-700/70 dark:bg-slate-900/45 dark:shadow-black/20 dark:hover:bg-slate-900/60 dark:hover:shadow-black/30">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-indigo-400/10 blur-3xl dark:bg-cyan-400/10"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <div className="border-b border-white/60 pb-4 dark:border-slate-700/70">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Your Tour
              </h2>
            </div>

            <p className="mt-4 wrap-break-words text-sm font-semibold text-slate-800 dark:text-slate-100">
              {packageTitle}
            </p>

            <div className="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex justify-between gap-3">
                <span>Departure</span>
                <span className="text-right font-medium text-slate-800 dark:text-slate-200">
                  {departureDate}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span>Travellers</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {travellers}
                </span>
              </div>
            </div>
          </div>
        </div>

        <PriceSummary
          pricePerPerson={pricePerPerson}
          travellers={travellers}
          currency={currency}
          serviceFee={serviceFee}
          discount={discount}
        />
      </div>
    </section>
  );
}

export default BookingPanel;
