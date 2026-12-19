
import Button from "../../../components/ui/Button";

interface InclusionsEditorProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  error?: string;
}

function InclusionsEditor({
  value,
  onChange,
  disabled = false,
  error,
}: InclusionsEditorProps) {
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

  const inputClass =
    "min-w-0 flex-1 rounded-xl border border-white/70 bg-white/40 px-4 py-3 text-sm text-slate-800 shadow-sm outline-none backdrop-blur-xl transition-all duration-200 placeholder:text-slate-400 hover:border-blue-300/70 hover:bg-white/55 focus:border-blue-400 focus:bg-white/65 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <section className="relative space-y-4 overflow-hidden rounded-2xl border border-white/70 bg-white/35 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-green-400/10 blur-3xl" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Package Inclusions
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            List everything included in the tour price.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={handleAdd}
        >
          + Add Inclusion
        </Button>
      </div>

      {value.length === 0 ? (
        <div className="relative z-10 rounded-xl border border-dashed border-white/70 bg-white/25 px-4 py-8 text-center backdrop-blur-xl">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/10">
            <svg
              className="h-5 w-5 text-green-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14m-7-7h14"
              />
            </svg>
          </div>

          <p className="text-sm font-medium text-slate-600">
            No inclusions added yet.
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Add services or benefits included in this package.
          </p>
        </div>
      ) : (
        <div className="relative z-10 space-y-3">
          {value.map((item, index) => (
            <div
              key={index}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-white/50 bg-white/20 p-2 transition-all duration-200 hover:border-white/70 hover:bg-white/35"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/10 text-sm font-semibold text-green-700">
                {index + 1}
              </span>

              <input
                type="text"
                value={item}
                onChange={(event) =>
                  handleUpdate(index, event.target.value)
                }
                placeholder="e.g. Accommodation"
                disabled={disabled}
                className={inputClass}
              />

              <button
                type="button"
                aria-label={`Remove inclusion ${index + 1}`}
                disabled={disabled}
                onClick={() => handleRemove(index)}
                className="shrink-0 rounded-xl border border-red-400/15 bg-red-50/50 px-3 py-2.5 text-sm font-medium text-red-600 transition-all duration-200 hover:border-red-400/30 hover:bg-red-100/70 disabled:cursor-not-allowed disabled:opacity-50"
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
          className="relative z-10 rounded-xl border border-red-300/40 bg-red-50/60 px-3 py-2 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </section>
  );
}

export default InclusionsEditor;
