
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
    <section className="relative space-y-4 overflow-hidden rounded-2xl border border-white/70 bg-white/35 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-red-400/10 blur-3xl" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Package Exclusions
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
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
          <div className="mt-4 rounded-xl border border-dashed border-white/70 bg-white/25 p-5 text-center backdrop-blur-xl">
            <p className="text-sm text-slate-500">
              No exclusions added yet.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {value.map((item, index) => (
              <div
                key={index}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-white/60 bg-white/25 p-3 transition-colors duration-200 hover:bg-white/40"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-300/30 bg-red-500/10 text-sm font-semibold text-red-700">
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
                  className="min-w-0 flex-1 rounded-xl border border-white/70 bg-white/40 px-4 py-3 text-sm text-slate-800 shadow-sm outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:border-white focus:border-blue-400/70 focus:bg-white/60 focus:ring-2 focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:bg-slate-100/50 disabled:opacity-60"
                />

                <button
                  type="button"
                  aria-label={`Remove exclusion ${index + 1}`}
                  disabled={disabled}
                  onClick={() => handleRemove(index)}
                  className="shrink-0 rounded-lg border border-red-300/30 bg-red-500/5 px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:border-red-300/50 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-red-300/40 bg-red-50/60 px-3 py-2 text-sm text-red-600"
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}

export default ExclusionsEditor;
