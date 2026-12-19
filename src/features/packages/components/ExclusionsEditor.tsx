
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

  const inputClass =
    "min-w-0 flex-1 rounded-xl border border-white/75 bg-white/55 px-4 py-3 text-sm text-[#14243D] shadow-sm shadow-[#14243D]/5 outline-none backdrop-blur-xl transition-all duration-200 placeholder:text-[#53616A]/60 hover:border-[#78B5C0] hover:bg-white/70 focus:border-[#367F91] focus:bg-white/80 focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:bg-slate-100/50 disabled:opacity-60 dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-100 dark:shadow-black/10 dark:placeholder:text-slate-500 dark:hover:border-[#78B5C0]/50 dark:hover:bg-slate-800/90 dark:focus:border-[#78B5C0] dark:focus:bg-slate-800 dark:focus:ring-[#78B5C0]/10 dark:disabled:bg-slate-900/60";

  return (
    <section className="relative space-y-4 overflow-hidden rounded-3xl border border-white/75 bg-white/50 p-5 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20 dark:hover:bg-slate-900/80 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-[#14243D] dark:text-slate-100">
              Package Exclusions
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-[#53616A] dark:text-slate-400">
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
          <div className="mt-5 rounded-2xl border border-dashed border-[#78B5C0]/50 bg-white/40 p-6 text-center shadow-inner shadow-white/50 backdrop-blur-xl dark:border-[#78B5C0]/25 dark:bg-slate-800/50 dark:shadow-black/10">
            <p className="text-sm font-medium text-[#53616A] dark:text-slate-400">
              No exclusions added yet.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {value.map((item, index) => (
              <div
                key={index}
                className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/75 bg-white/45 p-3 shadow-sm shadow-[#14243D]/5 backdrop-blur-xl transition-all duration-200 hover:border-[#78B5C0]/50 hover:bg-white/65 dark:border-white/10 dark:bg-slate-800/55 dark:shadow-black/10 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-800/80"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#78B5C0]/30 bg-[#367F91]/10 text-sm font-bold text-[#367F91] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#A9D2DB]">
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
                  className={inputClass}
                />

                <button
                  type="button"
                  aria-label={`Remove exclusion ${index + 1}`}
                  disabled={disabled}
                  onClick={() => handleRemove(index)}
                  className="shrink-0 rounded-xl border border-rose-300/40 bg-rose-50/60 px-3 py-2.5 text-xs font-semibold text-rose-700 transition-all duration-200 hover:border-rose-400/60 hover:bg-rose-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:border-rose-400/40 dark:hover:bg-rose-500/20 sm:text-sm"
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
            className="mt-4 rounded-xl border border-rose-300/40 bg-rose-50/70 px-4 py-3 text-sm font-medium text-rose-700 backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300"
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}

export default ExclusionsEditor;
