
import type {
  TestimonialStatus,
  TestimonialFilters as TestimonialFiltersType,
} from "../types/testimonial.types";

interface TestimonialFiltersProps {
  filters: TestimonialFiltersType;
  onChange: (
    filters: TestimonialFiltersType
  ) => void;
  className?: string;
}

export default function TestimonialFilters({
  filters,
  onChange,
  className = "",
}: TestimonialFiltersProps) {
  function updateFilter(
    updates: Partial<TestimonialFiltersType>
  ) {
    onChange({
      ...filters,
      ...updates,
      page: 1,
    });
  }

  const statusOptions: {
    label: string;
    value: TestimonialStatus | "";
  }[] = [
    { label: "All Reviews", value: "" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
  ];

  return (
    <div
      className={[
        "grid grid-cols-1 gap-4 rounded-2xl border border-slate-200",
        "bg-white p-4 sm:grid-cols-2 lg:grid-cols-4",
        "dark:border-slate-700 dark:bg-slate-900",
        className,
      ].join(" ")}
    >
      <div className="sm:col-span-2">
        <label
          htmlFor="testimonial-search"
          className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
        >
          Search Reviews
        </label>

        <input
          id="testimonial-search"
          type="search"
          value={filters.search ?? ""}
          onChange={(event) =>
            updateFilter({ search: event.target.value })
          }
          placeholder="Search customer or review..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#367F91] focus:ring-2 focus:ring-[#367F91]/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
      </div>

      <div>
        <label
          htmlFor="testimonial-status-filter"
          className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
        >
          Review Status
        </label>

        <select
          id="testimonial-status-filter"
          value={filters.status ?? ""}
          onChange={(event) =>
            updateFilter({
              status: event.target.value
                ? (event.target.value as TestimonialStatus)
                : undefined,
            })
          }
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#367F91] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="testimonial-sort"
          className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
        >
          Sort By
        </label>

        <select
          id="testimonial-sort"
          value={`${filters.sortBy ?? "createdAt"}:${filters.sortOrder ?? "desc"}`}
          onChange={(event) => {
            const [sortBy, sortOrder] = event.target.value.split(":");

            updateFilter({
              sortBy: sortBy as TestimonialFiltersType["sortBy"],
              sortOrder: sortOrder as "asc" | "desc",
            });
          }}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#367F91] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="createdAt:desc">Newest First</option>
          <option value="createdAt:asc">Oldest First</option>
          <option value="rating:desc">Highest Rating</option>
          <option value="rating:asc">Lowest Rating</option>
          <option value="customerName:asc">Customer A–Z</option>
          <option value="customerName:desc">Customer Z–A</option>
        </select>
      </div>
    </div>
  );
}
