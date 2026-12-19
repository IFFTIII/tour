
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
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/75 dark:hover:shadow-black/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-700 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 7h18M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 12h2m3 0h2m3 0h2M7 16h2"
              />
            </svg>
          </span>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Price Summary
          </h2>
        </div>

        <div className="mt-5 space-y-4 text-sm">
          <div className="flex items-start justify-between gap-4 rounded-xl border border-white/50 bg-white/20 p-3 dark:border-white/10 dark:bg-white/5">
            <div className="min-w-0">
              <p className="font-medium text-slate-700 dark:text-slate-200">
                Tour price
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {formatMoney(safePrice, currency)} × {safeTravellers}{" "}
                {safeTravellers === 1 ? "traveller" : "travellers"}
              </p>
            </div>

            <span className="shrink-0 font-semibold text-slate-900 dark:text-white">
              {formatMoney(subtotal, currency)}
            </span>
          </div>

          {safeServiceFee > 0 && (
            <div className="flex items-center justify-between gap-4 px-1">
              <span className="text-slate-600 dark:text-slate-300">
                Service fee
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {formatMoney(safeServiceFee, currency)}
              </span>
            </div>
          )}

          {appliedDiscount > 0 && (
            <div className="flex items-center justify-between gap-4 rounded-lg border border-green-400/20 bg-green-500/5 px-3 py-2 dark:border-green-400/20 dark:bg-green-400/10">
              <span className="font-medium text-green-700 dark:text-green-300">
                Discount
              </span>
              <span className="font-semibold text-green-700 dark:text-green-300">
                - {formatMoney(appliedDiscount, currency)}
              </span>
            </div>
          )}

          <div className="border-t border-dashed border-white/70 pt-4 dark:border-white/15">
            <div className="flex items-center justify-between gap-4">
              <span className="font-bold text-slate-900 dark:text-white">
                Estimated Total
              </span>

              <span className="text-xl font-bold text-blue-950 dark:text-blue-300">
                {formatMoney(total, currency)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-300/30 bg-white/20 p-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
            This is an estimated booking amount. Final charges are subject to
            confirmation of the package, availability, and applicable fees.
          </p>
        </div>
      </div>
    </section>
  );
}

export default PriceSummary;
