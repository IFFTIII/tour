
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
    "min-w-0 flex-1 rounded-xl border border-white/80 bg-white/60 px-4 py-3 text-sm text-[#14243D] shadow-sm shadow-[#14243D]/5 outline-none backdrop-blur-xl transition-all duration-200 placeholder:text-[#53616A]/60 hover:border-[#367F91]/40 hover:bg-white/75 focus:border-[#367F91]/60 focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-slate-900/55 dark:text-slate-100 dark:shadow-black/10 dark:placeholder:text-slate-400/60 dark:hover:border-[#78B5C0]/50 dark:hover:bg-slate-900/75 dark:focus:border-[#78B5C0] dark:focus:bg-slate-900/85 dark:focus:ring-[#78B5C0]/10";

  return (
    <section className="relative space-y-4 overflow-hidden rounded-2xl border border-white/80 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/20 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#14243D] dark:text-slate-100">
            Package Inclusions
          </h3>
          <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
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
                d="M12 5v14m-7-7h14"
              />
            </svg>
          </div>

          <p className="text-sm font-medium text-[#263F59] dark:text-slate-200">
            No inclusions added yet.
          </p>
          <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
            Add services or benefits included in this package.
          </p>
        </div>
      ) : (
        <div className="relative z-10 space-y-3">
          {value.map((item, index) => (
            <div
              key={index}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-white/70 bg-white/35 p-2 shadow-sm shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-200 hover:border-[#367F91]/25 hover:bg-white/55 dark:border-white/10 dark:bg-slate-950/30 dark:shadow-black/10 dark:hover:border-[#78B5C0]/25 dark:hover:bg-slate-950/50"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-sm font-semibold text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#78B5C0]/10 dark:text-[#78B5C0]">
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
                className="shrink-0 rounded-xl border border-red-300/40 bg-red-50/60 px-3 py-2.5 text-sm font-medium text-red-700 transition-all duration-200 hover:border-red-400/50 hover:bg-red-100/80 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-400/20 dark:bg-red-950/30 dark:text-red-300 dark:hover:border-red-400/40 dark:hover:bg-red-950/50"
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
          className="relative z-10 rounded-xl border border-red-300/40 bg-red-50/70 px-3 py-2 text-sm text-red-700 backdrop-blur-xl dark:border-red-400/20 dark:bg-red-950/30 dark:text-red-300"
        >
          {error}
        </p>
      )}
    </section>
  );
}

export default InclusionsEditor;
