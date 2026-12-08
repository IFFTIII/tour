
import Button from "../../../components/ui/Button";

interface ItineraryEditorProps {
  value: string[];
  onChange: (value: string[]) => void;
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
    onChange([...value, ""]);
  };

  const handleUpdateDay = (index: number, newValue: string) => {
    const updated = [...value];
    updated[index] = newValue;
    onChange(updated);
  };

  const handleRemoveDay = (index: number) => {
    onChange(value.filter((_, itemIndex) => itemIndex !== index));
  };

  const moveDay = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= value.length) return;

    const updated = [...value];
    [updated[index], updated[targetIndex]] = [
      updated[targetIndex],
      updated[index],
    ];

    onChange(updated);
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Tour Itinerary
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Add the daily activities and destinations.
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
          {value.map((day, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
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

              <textarea
                value={day}
                onChange={(event) =>
                  handleUpdateDay(index, event.target.value)
                }
                placeholder={`Day ${index + 1}: Enter activities, destinations and overnight stay...`}
                rows={4}
                disabled={disabled}
                className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
              />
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
