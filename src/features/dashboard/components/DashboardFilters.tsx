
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
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Dashboard Filters
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Select a date range for dashboard analytics.
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="flex-1">
          <TextInput
            label="Start Date"
            type="date"
            value={filters.startDate}
            max={filters.endDate || undefined}
            onChange={(value) => updateDate("startDate", value)}
          />
        </div>

        <div className="flex-1">
          <TextInput
            label="End Date"
            type="date"
            value={filters.endDate}
            min={filters.startDate || undefined}
            onChange={(value) => updateDate("endDate", value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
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
        <p className="mt-3 text-sm text-red-600" role="alert">
          End date must be later than or equal to start date.
        </p>
      )}
    </section>
  );
}

export default DashboardFilters;
