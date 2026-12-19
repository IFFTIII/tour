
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
    "h-12 w-full min-w-0 rounded-xl border border-white/75 bg-white/55 px-3 text-sm font-medium text-[#14243D] shadow-sm shadow-[#14243D]/5 outline-none backdrop-blur-xl transition-all duration-200 placeholder:font-normal placeholder:text-[#53616A]/60 hover:border-[#78B5C0] hover:bg-white/75 focus:border-[#367F91] focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-100 dark:shadow-black/10 dark:placeholder:text-slate-500 dark:hover:border-[#78B5C0]/50 dark:hover:bg-slate-800/90 dark:focus:border-[#78B5C0] dark:focus:bg-slate-800 dark:focus:ring-[#78B5C0]/10 dark:disabled:bg-slate-900/60";

  const labelClass =
    "mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#263F59] dark:text-slate-300";

  return (
    <section className="relative w-full min-w-0 overflow-hidden rounded-3xl border border-white/75 bg-white/50 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/80">
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-36 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15" />

      {/* Header */}
      <div className="relative z-10 flex flex-col gap-5 border-b border-white/70 p-5 dark:border-white/10 sm:p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#78B5C0]/30 bg-[#367F91]/10 text-[#367F91] shadow-sm shadow-[#14243D]/5 backdrop-blur-xl dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#A9D2DB] dark:shadow-black/10">
            <SlidersHorizontal size={23} />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold tracking-tight text-[#14243D] dark:text-slate-100">
              Find Your Perfect Tour
            </h2>

            <p className="mt-1 max-w-md text-sm leading-6 text-[#53616A] dark:text-slate-400">
              Customize your search to discover the right travel experience.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          disabled={disabled || !hasActiveFilters}
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-white/75 bg-white/50 px-4 py-2.5 text-sm font-semibold text-[#263F59] shadow-sm backdrop-blur-xl transition-all duration-200 hover:border-[#78B5C0] hover:bg-white/80 hover:text-[#367F91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-300 dark:shadow-black/10 dark:hover:border-[#78B5C0]/40 dark:hover:bg-slate-800 dark:hover:text-[#A9D2DB]"
        >
          <RotateCcw size={16} />
          Reset all
        </button>
      </div>

      {/* Filter fields */}
      <div className="relative z-10 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Destination */}
          <div className="min-w-0">
            <label className={labelClass}>
              <MapPin size={15} className="shrink-0 text-[#367F91] dark:text-[#78B5C0]" />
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
              <CalendarDays size={15} className="shrink-0 text-[#367F91] dark:text-[#78B5C0]" />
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
              <Banknote size={15} className="shrink-0 text-[#367F91] dark:text-[#78B5C0]" />
              <span>Minimum Budget</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#53616A] dark:text-slate-400">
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
              <Banknote size={15} className="shrink-0 text-[#367F91] dark:text-[#78B5C0]" />
              <span>Maximum Budget</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#53616A] dark:text-slate-400">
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
          <p
            role="alert"
            className="mt-5 rounded-xl border border-rose-300/40 bg-rose-50/70 px-4 py-3 text-sm font-medium text-rose-700 backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300"
          >
            Maximum budget must be greater than or equal to minimum budget.
          </p>
        )}

        {/* Footer */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/70 pt-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-sm text-[#53616A] dark:text-slate-400">
            <Search size={17} className="mt-0.5 shrink-0 text-[#367F91] dark:text-[#78B5C0]" />
            <span>
              Refine your search by your travel preferences.
            </span>
          </div>

          <span className="text-sm font-semibold text-[#263F59] dark:text-slate-200 sm:text-right">
            {hasActiveFilters ? "Filters applied" : "Showing all options"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default FilterPanel;
