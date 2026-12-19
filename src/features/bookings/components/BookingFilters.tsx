
import type {
  BookingFilters as BookingFiltersType,
  BookingStatus,
} from "../types/booking.types";

import TextInput from "../../../components/ui/TextInput";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

interface BookingFiltersProps {
  filters: BookingFiltersType;
  onChange: (filters: BookingFiltersType) => void;
  onReset: () => void;
}

function isBookingStatus(value: string): value is BookingStatus {
  return (
    value === "pending" ||
    value === "approved" ||
    value === "rejected"
  );
}

function BookingFilters({
  filters,
  onChange,
  onReset,
}: BookingFiltersProps) {
  const updateFilter = (
    field: "search" | "startDate" | "endDate",
    value: string
  ) => {
    onChange({
      ...filters,
      [field]: value,
    });
  };

  const handleStatusChange = (value: string) => {
    if (value === "" || isBookingStatus(value)) {
      onChange({
        ...filters,
        status: value,
      });
    }
  };

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-700/70 dark:bg-slate-900/45 dark:shadow-black/20 dark:hover:bg-slate-900/60 dark:hover:shadow-black/30">
      {/* Subtle ambient background */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl dark:bg-cyan-400/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/60 pb-4 dark:border-slate-700/70">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Filter Bookings
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search and narrow down booking records.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={onReset}>
          Reset Filters
        </Button>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <TextInput
          label="Search"
          value={filters.search}
          onChange={(value) => updateFilter("search", value)}
          placeholder="Name, email or reference"
        />

        <Select
          label="Booking Status"
          value={filters.status}
          options={statusOptions}
          onChange={handleStatusChange}
        />

        <TextInput
          label="Departure From"
          type="date"
          value={filters.startDate}
          onChange={(value) => updateFilter("startDate", value)}
        />

        <TextInput
          label="Departure To"
          type="date"
          value={filters.endDate}
          min={filters.startDate || undefined}
          onChange={(value) => updateFilter("endDate", value)}
        />
      </div>
    </section>
  );
}

export default BookingFilters;
