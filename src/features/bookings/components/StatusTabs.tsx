
import type { BookingStatus } from "../schemas/booking.types";

type StatusFilter = BookingStatus | "All";

interface StatusTabsProps {
  activeStatus: StatusFilter;
  counts: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  };
  onChange: (status: StatusFilter) => void;
}

const tabs: {
  label: string;
  value: StatusFilter;
  countKey: keyof StatusTabsProps["counts"];
}[] = [
  { label: "All Bookings", value: "All", countKey: "total" },
  { label: "Pending", value: "pending", countKey: "pending" },
  { label: "Approved", value: "approved", countKey: "approved" },
  { label: "Rejected", value: "rejected", countKey: "rejected" },
];

function StatusTabs({
  activeStatus,
  counts,
  onChange,
}: StatusTabsProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/35 p-2 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
      <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-blue-400/10 blur-3xl" />

      <div
        className="relative z-10 flex gap-2 overflow-x-auto"
        role="group"
        aria-label="Filter bookings by status"
      >
        {tabs.map((tab) => {
          const isActive = activeStatus === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onChange(tab.value)}
              aria-pressed={isActive}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "border-blue-300/50 bg-blue-500/10 text-blue-700 shadow-sm shadow-blue-900/5"
                  : "border-transparent bg-white/15 text-slate-500 hover:border-white/60 hover:bg-white/50 hover:text-slate-800"
              }`}
            >
              {tab.label}

              <span
                className={`rounded-full border px-2 py-0.5 text-xs font-semibold tabular-nums ${
                  isActive
                    ? "border-blue-300/40 bg-blue-100/70 text-blue-700"
                    : "border-white/60 bg-white/45 text-slate-600"
                }`}
              >
                {counts[tab.countKey]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default StatusTabs;
