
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
    <section className="relative isolate space-y-4 overflow-hidden rounded-2xl border border-white/60 bg-white/45 p-5 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/25 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />
      <div className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-36 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#14243D] dark:text-slate-100">
            Tour Itinerary
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#53616A] dark:text-slate-400">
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
        <div className="relative z-10 rounded-xl border border-dashed border-[#367F91]/30 bg-white/35 px-4 py-8 text-center backdrop-blur-xl dark:border-[#78B5C0]/25 dark:bg-slate-950/30">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 dark:border-[#78B5C0]/20 dark:bg-[#78B5C0]/10">
            <svg
              className="h-5 w-5 text-[#367F91] dark:text-[#78B5C0]"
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

          <p className="text-sm font-medium text-[#263F59] dark:text-slate-200">
            No itinerary days added yet.
          </p>
          <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
            Start by adding your first tour day.
          </p>
        </div>
      ) : (
        <div className="relative z-10 space-y-4">
          {value.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-white/70 bg-white/35 shadow-sm shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-200 hover:border-[#78B5C0]/50 hover:bg-white/50 dark:border-white/10 dark:bg-slate-950/30 dark:shadow-black/15 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-950/45"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/60 bg-white/25 p-4 dark:border-white/10 dark:bg-slate-900/45">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-sm font-bold text-[#263F59] dark:border-[#78B5C0]/20 dark:bg-[#78B5C0]/10 dark:text-[#78B5C0]">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-[#14243D] dark:text-slate-100">
                    Day {index + 1}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Move day ${index + 1} up`}
                    disabled={disabled || index === 0}
                    onClick={() => moveDay(index, -1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/70 bg-white/50 text-sm font-semibold text-[#263F59] shadow-sm transition-all hover:border-[#78B5C0]/60 hover:bg-[#DCE2E3]/60 hover:text-[#14243D] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-[#78B5C0]/50 dark:hover:bg-[#78B5C0]/10 dark:hover:text-[#78B5C0]"
                  >
                    ↑
                  </button>

                  <button
                    type="button"
                    aria-label={`Move day ${index + 1} down`}
                    disabled={disabled || index === value.length - 1}
                    onClick={() => moveDay(index, 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/70 bg-white/50 text-sm font-semibold text-[#263F59] shadow-sm transition-all hover:border-[#78B5C0]/60 hover:bg-[#DCE2E3]/60 hover:text-[#14243D] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-[#78B5C0]/50 dark:hover:bg-[#78B5C0]/10 dark:hover:text-[#78B5C0]"
                  >
                    ↓
                  </button>

                  <button
                    type="button"
                    aria-label={`Remove day ${index + 1}`}
                    disabled={disabled}
                    onClick={() => handleRemoveDay(index)}
                    className="rounded-lg border border-red-400/20 bg-red-50/70 px-3 py-2 text-xs font-semibold text-red-700 transition-all hover:border-red-400/40 hover:bg-red-100/80 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-400/20 dark:bg-red-950/30 dark:text-red-300 dark:hover:border-red-400/40 dark:hover:bg-red-950/50"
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
          className="relative z-10 rounded-xl border border-red-300/50 bg-red-50/75 px-3 py-2 text-sm text-red-700 backdrop-blur-xl dark:border-red-400/20 dark:bg-red-950/30 dark:text-red-300"
        >
          {error}
        </p>
      )}
    </section>
  );
}

export default ItineraryEditor;
