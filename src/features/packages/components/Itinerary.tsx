
import { useState } from "react";

export interface ItineraryDay {
  id: string;
  day: number;
  title: string;
  description: string;
  activities?: string[];
  overnight?: string;
}

interface ItineraryProps {
  days: ItineraryDay[];
  title?: string;
  initiallyExpanded?: boolean;
}

function Itinerary({
  days,
  title = "Tour Itinerary",
  initiallyExpanded = false,
}: ItineraryProps) {
  const [expandedDays, setExpandedDays] = useState<string[]>(
    initiallyExpanded ? days.map((item) => item.id) : []
  );

  const toggleDay = (dayId: string) => {
    setExpandedDays((current) =>
      current.includes(dayId)
        ? current.filter((id) => id !== dayId)
        : [...current, dayId]
    );
  };

  if (days.length === 0) {
    return (
      <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
        <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative z-10">
          <h2 className="text-xl font-bold text-slate-900">
            {title}
          </h2>

          <p className="mt-3 rounded-xl border border-dashed border-white/70 bg-white/25 px-4 py-5 text-sm text-slate-500">
            The itinerary for this tour has not been added yet.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10 mb-6">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Explore the day-by-day travel plan.
        </p>
      </div>

      <div className="relative z-10 space-y-3">
        {days.map((item, index) => {
          const isExpanded = expandedDays.includes(item.id);

          return (
            <article
              key={item.id}
              className="overflow-hidden rounded-xl border border-white/60 bg-white/25 shadow-sm shadow-slate-900/5 backdrop-blur-xl transition-all duration-200 hover:border-white/80 hover:bg-white/40"
            >
              <button
                type="button"
                onClick={() => toggleDay(item.id)}
                aria-expanded={isExpanded}
                aria-controls={`itinerary-content-${item.id}`}
                className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-sm font-bold text-blue-700 shadow-sm">
                  {item.day}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-teal-700">
                    Day {item.day}
                  </span>

                  <span className="mt-1 block wrap-break-words font-semibold text-slate-900">
                    {item.title}
                  </span>
                </span>

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/40 text-lg text-slate-500 transition-transform duration-200 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  ⌄
                </span>
              </button>

              {isExpanded && (
                <div
                  id={`itinerary-content-${item.id}`}
                  className="border-t border-white/60 bg-white/15 px-4 pb-5 pt-4 sm:pl-20"
                >
                  <p className="text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  {item.activities && item.activities.length > 0 && (
                    <div className="mt-5">
                      <h3 className="text-sm font-semibold text-slate-900">
                        Activities and Highlights
                      </h3>

                      <ul className="mt-3 space-y-2">
                        {item.activities.map((activity, activityIndex) => (
                          <li
                            key={`${item.id}-activity-${activityIndex}`}
                            className="flex items-start gap-3 rounded-lg border border-white/40 bg-white/20 px-3 py-2 text-sm text-slate-600"
                          >
                            <span
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-teal-400/20 bg-teal-400/10 text-xs font-bold text-teal-700"
                              aria-hidden="true"
                            >
                              ✓
                            </span>

                            <span className="min-w-0 wrap-break-words">
                              {activity}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.overnight && (
                    <div className="mt-5 rounded-xl border border-indigo-300/20 bg-indigo-50/40 p-4 backdrop-blur-xl">
                      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                        Overnight Stay
                      </p>

                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {item.overnight}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {index !== days.length - 1 && (
                <span className="sr-only">Next itinerary day</span>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Itinerary;
