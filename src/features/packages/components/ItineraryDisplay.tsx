
import { useState } from "react";

import type { PackageItineraryDay } from "../types/package.types";

interface ItineraryDisplayProps {
  days: PackageItineraryDay[];
  title?: string;
  initiallyExpanded?: boolean;
}

function ItineraryDisplay({
  days,
  title = "Tour Itinerary",
  initiallyExpanded = true,
}: ItineraryDisplayProps) {
  const [expandedDays, setExpandedDays] = useState<number[]>(
    initiallyExpanded ? days.map((_, index) => index) : []
  );

  const toggleDay = (index: number) => {
    setExpandedDays((current) =>
      current.includes(index)
        ? current.filter((dayIndex) => dayIndex !== index)
        : [...current, index]
    );
  };

  if (days.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/20 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="relative z-10 mb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#78B5C0]">
          Your journey, day by day
        </span>

        <h2 className="mt-2 text-xl font-bold text-[#14243D] dark:text-slate-100 sm:text-2xl">
          {title}
        </h2>

        <p className="mt-2 text-sm text-[#53616A] dark:text-slate-400">
          Explore the activities and experiences planned for each day of your
          tour.
        </p>
      </div>

      <div className="relative z-10 space-y-3">
        {days.map((item, index) => {
          const isExpanded = expandedDays.includes(index);

          return (
            <article
              key={`${item.day}-${index}`}
              className="overflow-hidden rounded-xl border border-white/80 bg-white/45 shadow-sm shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/30 hover:bg-white/60 dark:border-white/10 dark:bg-slate-950/30 dark:shadow-black/10 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-950/45"
            >
              <button
                type="button"
                onClick={() => toggleDay(index)}
                aria-expanded={isExpanded}
                className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#367F91] dark:hover:bg-white/5 dark:focus-visible:ring-[#78B5C0]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-sm font-bold text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#78B5C0]/10 dark:text-[#78B5C0]">
                    {index + 1}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#367F91] dark:text-[#78B5C0]">
                      Day {item.day || index + 1}
                    </span>

                    <span className="mt-1 block text-sm font-semibold text-[#14243D] dark:text-slate-100 sm:text-base">
                      {item.title || `Day ${index + 1}`}
                    </span>
                  </span>
                </span>

                <svg
                  className={`h-5 w-5 shrink-0 text-[#367F91] transition-transform duration-200 dark:text-[#78B5C0] ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </button>

              {isExpanded && (
                <div className="border-t border-white/70 px-4 pb-5 pt-4 pl-17 dark:border-white/10">
                  <p className="whitespace-pre-line text-sm leading-7 text-[#53616A] dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="relative z-10 mt-5 flex items-center gap-2 text-xs font-medium text-[#53616A] dark:text-slate-400">
        <span className="h-2 w-2 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />
        {days.length} {days.length === 1 ? "day" : "days"} planned
      </div>
    </section>
  );
}

export default ItineraryDisplay;
