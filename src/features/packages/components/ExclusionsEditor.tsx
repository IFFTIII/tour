
import Button from "../../../components/ui/Button";

interface ExclusionsEditorProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  error?: string;
}

function ExclusionsEditor({
  value,
  onChange,
  disabled = false,
  error,
}: ExclusionsEditorProps) {
  const handleAdd = () => {
    onChange([...value, ""]);
  };

  const handleUpdate = (index: number, newValue: string) => {
    const updated = [...value];
    updated[index] = newValue;
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    onChange(value.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Package Exclusions
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Specify expenses that travelers must pay separately.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={handleAdd}
        >
          + Add Exclusion
        </Button>
      </div>

      {value.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
          <p className="text-sm text-slate-500">
            No exclusions added yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {value.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-sm font-semibold text-red-700">
                {index + 1}
              </span>

              <input
                type="text"
                value={item}
                onChange={(event) =>
                  handleUpdate(index, event.target.value)
                }
                placeholder="e.g. Personal expenses"
                disabled={disabled}
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
              />

              <button
                type="button"
                aria-label={`Remove exclusion ${index + 1}`}
                disabled={disabled}
                onClick={() => handleRemove(index)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                Remove
              </button>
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

export default ExclusionsEditor;
