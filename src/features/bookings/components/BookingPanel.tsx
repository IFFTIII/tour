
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
    <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
      {/* Booking Form */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">
        <BookingForm
          onSubmit={handleBookingSubmit}
          onValuesChange={(values) => setTravellers(values.travellers)}
          submitting={submitting}
        />
      </div>

      {/* Booking Summary */}
      <div className="space-y-4 lg:sticky lg:top-6 lg:col-span-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold text-slate-900">
            Your Tour
          </h2>

          <p className="mt-3 text-sm font-semibold text-slate-800">
            {packageTitle}
          </p>

          <div className="mt-3 space-y-2 text-sm text-slate-500">
            <div className="flex justify-between gap-3">
              <span>Departure</span>
              <span className="text-right font-medium text-slate-800">
                {departureDate}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span>Travellers</span>
              <span className="font-medium text-slate-800">
                {travellers}
              </span>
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
