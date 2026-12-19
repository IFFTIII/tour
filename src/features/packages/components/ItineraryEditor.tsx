
import Button from "../../../components/ui/Button";
import TextInput from "../../../components/ui/TextInput";
import Textarea from "../../../components/ui/Textarea";

import type { PackageItineraryDay } from "../types/package.types";

interface ItineraryEditorProps {
  value: PackageItineraryDay[];
  onChange: (value: PackageItineraryDay[]) => void;
  disabled?: boolean;
  error?: string;
}

function ItineraryEditor({
  value,
  onChange,
  disabled = false,
  error,
}: ItineraryEditorProps) {
  const handleAddDay = () => {
    onChange([
      ...value,
      {
        day: value.length + 1,
        title: "",
        description: "",
      },
    ]);
  };

  const handleUpdateDay = (
    index: number,
    field: "title" | "description",
    newValue: string
  ) => {
    onChange(
      value.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: newValue }
          : item
      )
    );
  };

  const handleRemoveDay = (index: number) => {
    onChange(
      value
        .filter((_, itemIndex) => itemIndex !== index)
        .map((item, itemIndex) => ({
          ...item,
          day: itemIndex + 1,
        }))
    );
  };

  const moveDay = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= value.length) {
      return;
    }

    const updated = [...value];

    [updated[index], updated[targetIndex]] = [
      updated[targetIndex],
      updated[index],
    ];

    onChange(
      updated.map((item, itemIndex) => ({
        ...item,
        day: itemIndex + 1,
      }))
    );
  };

  return (
    <section className="relative space-y-4 overflow-hidden rounded-2xl border border-white/70 bg-white/35 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Tour Itinerary
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Add daily activities, destinations and overnight stays.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={handleAddDay}
        >
          + Add Day
        </Button>
      </div>

      {value.length === 0 ? (
        <div className="relative z-10 rounded-xl border border-dashed border-white/70 bg-white/25 px-4 py-8 text-center backdrop-blur-xl">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10">
            <svg
              className="h-5 w-5 text-blue-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
              />
            </svg>
          </div>

          <p className="text-sm font-medium text-slate-600">
            No itinerary days added yet.
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Start by adding your first tour day.
          </p>
        </div>
      ) : (
        <div className="relative z-10 space-y-4">
          {value.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-white/60 bg-white/25 shadow-sm shadow-slate-900/5 backdrop-blur-xl transition-all duration-200 hover:border-white/80 hover:bg-white/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/50 bg-white/20 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-sm font-bold text-blue-700">
                    {index + 1}
                  </span>

                  <span className="text-sm font-semibold text-slate-800">
                    Day {index + 1}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Move day ${index + 1} up`}
                    disabled={disabled || index === 0}
                    onClick={() => moveDay(index, -1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/70 bg-white/40 text-sm font-semibold text-slate-600 shadow-sm transition-all hover:border-blue-300/60 hover:bg-blue-50/70 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ↑
                  </button>

                  <button
                    type="button"
                    aria-label={`Move day ${index + 1} down`}
                    disabled={disabled || index === value.length - 1}
                    onClick={() => moveDay(index, 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/70 bg-white/40 text-sm font-semibold text-slate-600 shadow-sm transition-all hover:border-blue-300/60 hover:bg-blue-50/70 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ↓
                  </button>

                  <button
                    type="button"
                    aria-label={`Remove day ${index + 1}`}
                    disabled={disabled}
                    onClick={() => handleRemoveDay(index)}
                    className="rounded-lg border border-red-400/15 bg-red-50/50 px-3 py-2 text-xs font-semibold text-red-600 transition-all hover:border-red-400/30 hover:bg-red-100/70 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="space-y-4 p-4">
                <TextInput
                  label="Day Title"
                  value={item.title}
                  onChange={(newValue) =>
                    handleUpdateDay(index, "title", newValue)
                  }
                  placeholder={`Day ${index + 1} title`}
                  disabled={disabled}
                />

                <Textarea
                  label="Day Description"
                  value={item.description}
                  onChange={(newValue) =>
                    handleUpdateDay(index, "description", newValue)
                  }
                  placeholder="Describe activities, destinations and overnight stay..."
                  rows={4}
                  disabled={disabled}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="relative z-10 rounded-xl border border-red-300/40 bg-red-50/60 px-3 py-2 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </section>
  );
}

export default ItineraryEditor;
