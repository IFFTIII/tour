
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
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="mt-3 text-sm text-slate-500">
          The itinerary for this tour has not been added yet.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Explore the day-by-day travel plan.
        </p>
      </div>

      <div className="space-y-4">
        {days.map((item, index) => {
          const isExpanded = expandedDays.includes(item.id);

          return (
            <article
              key={item.id}
              className="relative rounded-xl border border-slate-200 bg-white"
            >
              <button
                type="button"
                onClick={() => toggleDay(item.id)}
                aria-expanded={isExpanded}
                aria-controls={`itinerary-content-${item.id}`}
                className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                  {item.day}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-teal-700">
                    Day {item.day}
                  </span>
                  <span className="mt-1 block font-semibold text-slate-900">
                    {item.title}
                  </span>
                </span>

                <span
                  className={`shrink-0 text-lg text-slate-500 transition-transform ${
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
                  className="border-t border-slate-100 px-4 pb-5 pt-4 sm:pl-18"
                >
                  <p className="text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  {item.activities && item.activities.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-sm font-semibold text-slate-900">
                        Activities and Highlights
                      </h3>

                      <ul className="mt-2 space-y-2">
                        {item.activities.map((activity, activityIndex) => (
                          <li
                            key={`${item.id}-activity-${activityIndex}`}
                            className="flex items-start gap-2 text-sm text-slate-600"
                          >
                            <span className="mt-0.5 text-teal-600">
                              ✓
                            </span>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.overnight && (
                    <div className="mt-4 rounded-lg bg-slate-50 p-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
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
