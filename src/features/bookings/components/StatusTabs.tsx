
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
  { label: "Pending", value: "Pending", countKey: "pending" },
  { label: "Approved", value: "Approved", countKey: "approved" },
  { label: "Rejected", value: "Rejected", countKey: "rejected" },
];

function StatusTabs({
  activeStatus,
  counts,
  onChange,
}: StatusTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto border-b border-slate-200">
      {tabs.map((tab) => {
        const isActive = activeStatus === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            aria-pressed={isActive}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition ${
              isActive
                ? "border-blue-600 text-blue-700"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab.label}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isActive
                  ? "bg-blue-100 text-blue-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {counts[tab.countKey]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default StatusTabs;
