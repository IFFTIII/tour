
import {
  CalendarDays,
  MapPin,
  Banknote,
  RotateCcw,
  SlidersHorizontal,
  Search,
} from "lucide-react";

export interface PackageFilters {
  destination: string;
  duration: string;
  minPrice: number | "";
  maxPrice: number | "";
}

interface FilterPanelProps {
  filters: PackageFilters;
  destinations: string[];
  onChange: (filters: PackageFilters) => void;
  onReset: () => void;
  disabled?: boolean;
}

function FilterPanel({
  filters,
  destinations,
  onChange,
  onReset,
  disabled = false,
}: FilterPanelProps) {
  const hasActiveFilters =
    filters.destination !== "" ||
    filters.duration !== "" ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "";

  const hasInvalidPriceRange =
    filters.minPrice !== "" &&
    filters.maxPrice !== "" &&
    filters.minPrice > filters.maxPrice;

  const updateFilter = <K extends keyof PackageFilters>(
    key: K,
    value: PackageFilters[K]
  ) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  const inputClass =
    "h-12 w-full min-w-0 rounded-xl border border-white/70 bg-white/40 px-3 text-sm text-slate-700 shadow-sm outline-none backdrop-blur-xl transition-all duration-200 placeholder:text-slate-400 hover:border-blue-300/70 hover:bg-white/55 focus:border-blue-400 focus:bg-white/65 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass =
    "mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600";

  return (
    <section className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

      {/* Header */}
      <div className="relative z-10 flex flex-col gap-5 border-b border-white/60 p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-600 shadow-sm">
            <SlidersHorizontal size={23} />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold text-slate-900">
              Find Your Perfect Tour
            </h2>
            <p className="mt-1 max-w-md text-sm leading-6 text-slate-600">
              Customize your search to discover the right travel experience.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          disabled={disabled || !hasActiveFilters}
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-white/60 bg-white/30 px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:border-blue-300/50 hover:bg-white/60 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw size={16} />
          Reset all
        </button>
      </div>

      {/* Filter Fields */}
      <div className="relative z-10 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* Destination */}
          <div className="min-w-0">
            <label className={labelClass}>
              <MapPin size={15} className="shrink-0 text-blue-500" />
              <span>Destination</span>
            </label>

            <select
              value={filters.destination}
              onChange={(e) =>
                updateFilter("destination", e.target.value)
              }
              disabled={disabled}
              className={inputClass}
            >
              <option value="">All destinations</option>

              {destinations.map((destination) => (
                <option key={destination} value={destination}>
                  {destination}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className="min-w-0">
            <label className={labelClass}>
              <CalendarDays size={15} className="shrink-0 text-blue-500" />
              <span>Tour Duration</span>
            </label>

            <select
              value={filters.duration}
              onChange={(e) => updateFilter("duration", e.target.value)}
              disabled={disabled}
              className={inputClass}
            >
              <option value="">Any duration</option>
              <option value="1-3">1–3 days</option>
              <option value="4-7">4–7 days</option>
              <option value="8-14">8–14 days</option>
              <option value="15+">15+ days</option>
            </select>
          </div>

          {/* Minimum Budget */}
          <div className="min-w-0">
            <label className={labelClass}>
              <Banknote size={15} className="shrink-0 text-blue-500" />
              <span>Minimum Budget</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                PKR
              </span>

              <input
                type="number"
                min="0"
                placeholder="Min price"
                value={filters.minPrice}
                onChange={(e) =>
                  updateFilter(
                    "minPrice",
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                disabled={disabled}
                className={`${inputClass} pl-12`}
              />
            </div>
          </div>

          {/* Maximum Budget */}
          <div className="min-w-0">
            <label className={labelClass}>
              <Banknote size={15} className="shrink-0 text-blue-500" />
              <span>Maximum Budget</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                PKR
              </span>

              <input
                type="number"
                min="0"
                placeholder="Max price"
                value={filters.maxPrice}
                onChange={(e) =>
                  updateFilter(
                    "maxPrice",
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                disabled={disabled}
                className={`${inputClass} pl-12`}
              />
            </div>
          </div>
        </div>

        {/* Validation */}
        {hasInvalidPriceRange && (
          <p className="mt-4 rounded-xl border border-red-300/40 bg-red-50/60 px-4 py-3 text-sm font-medium text-red-600">
            Maximum budget must be greater than or equal to minimum budget.
          </p>
        )}

        {/* Footer */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-sm text-slate-600">
            <Search size={17} className="mt-0.5 shrink-0 text-blue-500" />
            <span>
              Refine your search by your travel preferences.
            </span>
          </div>

          <span className="text-sm font-semibold text-slate-700 sm:text-right">
            {hasActiveFilters ? "Filters applied" : "Showing all options"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default FilterPanel;
