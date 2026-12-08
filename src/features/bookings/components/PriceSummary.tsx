
interface PriceSummaryProps {
  pricePerPerson: number;
  travellers: number;
  currency?: string;
  serviceFee?: number;
  discount?: number;
}

function formatMoney(amount: number, currency: string): string {
  const formatted = new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 0,
  }).format(amount);

  return `${currency} ${formatted}`;
}

function PriceSummary({
  pricePerPerson,
  travellers,
  currency = "PKR",
  serviceFee = 0,
  discount = 0,
}: PriceSummaryProps) {
  const safePrice = Math.max(0, pricePerPerson);
  const safeTravellers = Math.max(1, Math.floor(travellers));
  const safeServiceFee = Math.max(0, serviceFee);
  const safeDiscount = Math.max(0, discount);

  const subtotal = safePrice * safeTravellers;
  const totalBeforeDiscount = subtotal + safeServiceFee;
  const appliedDiscount = Math.min(safeDiscount, totalBeforeDiscount);
  const total = totalBeforeDiscount - appliedDiscount;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">
        Price Summary
      </h2>

      <div className="mt-5 space-y-4 text-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-medium text-slate-700">
              Tour price
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {formatMoney(safePrice, currency)} × {safeTravellers}{" "}
              {safeTravellers === 1 ? "traveller" : "travellers"}
            </p>
          </div>

          <span className="font-semibold text-slate-900">
            {formatMoney(subtotal, currency)}
          </span>
        </div>

        {safeServiceFee > 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-600">Service fee</span>
            <span className="font-medium text-slate-900">
              {formatMoney(safeServiceFee, currency)}
            </span>
          </div>
        )}

        {appliedDiscount > 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-green-700">Discount</span>
            <span className="font-semibold text-green-700">
              - {formatMoney(appliedDiscount, currency)}
            </span>
          </div>
        )}

        <div className="border-t border-dashed border-slate-200 pt-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-bold text-slate-900">
              Estimated Total
            </span>

            <span className="text-xl font-bold text-blue-950">
              {formatMoney(total, currency)}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        This is an estimated booking amount. Final charges are subject to
        confirmation of the package, availability, and applicable fees.
      </p>
    </section>
  );
}

export default PriceSummary;
