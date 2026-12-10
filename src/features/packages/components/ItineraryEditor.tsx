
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
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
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
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
          <p className="text-sm text-slate-500">
            No itinerary days added yet.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Start by adding your first tour day.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {value.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-800">
                  Day {index + 1}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Move day ${index + 1} up`}
                    disabled={disabled || index === 0}
                    onClick={() => moveDay(index, -1)}
                    className="rounded-lg border border-slate-200 px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ↑
                  </button>

                  <button
                    type="button"
                    aria-label={`Move day ${index + 1} down`}
                    disabled={disabled || index === value.length - 1}
                    onClick={() => moveDay(index, 1)}
                    className="rounded-lg border border-slate-200 px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ↓
                  </button>

                  <button
                    type="button"
                    aria-label={`Remove day ${index + 1}`}
                    disabled={disabled}
                    onClick={() => handleRemoveDay(index)}
                    className="rounded-lg px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="space-y-3">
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
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}

export default ItineraryEditor;
