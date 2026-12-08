
import type { BookingFilters as BookingFiltersType } from "../schemas/booking.types";
import TextInput from "../../../components/ui/TextInput";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

interface BookingFiltersProps {
  filters: BookingFiltersType;
  onChange: (filters: BookingFiltersType) => void;
  onReset: () => void;
}

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Pending", value: "Pending" },
  { label: "Approved", value: "Approved" },
  { label: "Rejected", value: "Rejected" },
];

function BookingFilters({
  filters,
  onChange,
  onReset,
}: BookingFiltersProps) {
  const updateFilter = (
    field: keyof BookingFiltersType,
    value: string
  ) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Filter Bookings
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Search and narrow down booking records.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={onReset}>
          Reset Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          onChange={(value) => updateFilter("status", value)}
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
    </div>
  );
}

export default BookingFilters;
