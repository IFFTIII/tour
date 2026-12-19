import TextInput from "../../../components/ui/TextInput";
import Button from "../../../components/ui/Button";

export interface DashboardDateFilters {
  startDate: string;
  endDate: string;
}

interface DashboardFiltersProps {
  filters: DashboardDateFilters;
  onChange: (filters: DashboardDateFilters) => void;
  onApply: () => void;
  onReset: () => void;
  loading?: boolean;
}

function DashboardFilters({
  filters,
  onChange,
  onApply,
  onReset,
  loading = false,
}: DashboardFiltersProps) {
  const updateDate = (
    field: keyof DashboardDateFilters,
    value: string
  ) => {
    onChange({
      ...filters,
      [field]: value,
    });
  };

  const invalidRange =
    Boolean(filters.startDate && filters.endDate) &&
    filters.startDate > filters.endDate;

  return (
    <section
      className="
        relative isolate overflow-hidden rounded-2xl
        border border-white/75 bg-white/55
        shadow-lg shadow-[#14243D]/[0.06]
        backdrop-blur-2xl
        transition-all duration-300
        hover:bg-white/65
        hover:shadow-xl hover:shadow-[#14243D]/10
      "
    >
      {/* Glass highlight */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-16 -top-16
          h-48 w-48 rounded-full
          bg-[#78B5C0]/15 blur-3xl
        "
      />

      {/* Header */}
      <div className="relative z-10 border-b border-[#263F59]/10 bg-white/20 p-5 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-[#367F91]">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
              <path d="m9 15 2 2 4-4" />
            </svg>
          </div>

          <div>
            <h2 className="text-base font-bold tracking-tight text-[#14243D]">
              Dashboard Filters
            </h2>

            <p className="mt-1 text-sm text-[#53616A]">
              Select a date range for dashboard analytics.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="relative z-10 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="min-w-0 flex-1 rounded-xl border border-white/70 bg-white/30 p-3 shadow-sm shadow-[#14243D]/[0.03] backdrop-blur-lg">
            <TextInput
              label="Start Date"
              type="date"
              value={filters.startDate}
              max={filters.endDate || undefined}
              onChange={(value) => updateDate("startDate", value)}
            />
          </div>

          <div className="min-w-0 flex-1 rounded-xl border border-white/70 bg-white/30 p-3 shadow-sm shadow-[#14243D]/[0.03] backdrop-blur-lg">
            <TextInput
              label="End Date"
              type="date"
              value={filters.endDate}
              min={filters.startDate || undefined}
              onChange={(value) => updateDate("endDate", value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 lg:shrink-0">
            <Button
              onClick={onApply}
              loading={loading}
              disabled={loading || invalidRange}
            >
              Apply Filters
            </Button>

            <Button
              variant="outline"
              onClick={onReset}
              disabled={loading}
            >
              Reset
            </Button>
          </div>
        </div>

        {invalidRange && (
          <p
            className="mt-4 rounded-xl border border-rose-200/70 bg-rose-50/75 px-4 py-3 text-sm font-medium text-rose-700 backdrop-blur-md"
            role="alert"
          >
            End date must be later than or equal to start date.
          </p>
        )}
      </div>
    </section>
  );
}

export default DashboardFilters;