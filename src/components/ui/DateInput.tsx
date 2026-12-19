
import { useId } from "react";

interface DateInputProps {
  label: string;
  value: string;
  min?: string;
  max?: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

function DateInput({
  label,
  value,
  min,
  max,
  onChange,
  error,
  disabled = false,
  required = false,
}: DateInputProps) {
  const generatedId = useId();
  const inputId = `date-input-${generatedId}`;
  const errorId = `${inputId}-error`;

  return (
    <div className="w-full min-w-0">
      {/* Input Label */}
      <label
        htmlFor={inputId}
        className="
          mb-2 block text-sm font-medium
          text-slate-700 dark:text-slate-200
        "
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {/* Date Field */}
      <input
        id={inputId}
        type="date"
        value={value}
        min={min}
        max={max}
        required={required}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`
          block w-full min-w-0 rounded-xl border
          px-4 py-3
          text-sm text-slate-800
          shadow-sm backdrop-blur-xl
          outline-none transition-all duration-300
          disabled:cursor-not-allowed
          disabled:bg-slate-100/50
          disabled:text-slate-400
          disabled:opacity-60
          dark:disabled:border-slate-700
          dark:disabled:bg-slate-800/60
          dark:disabled:text-slate-500
          ${
            error
              ? `
                border-red-400/70 bg-red-50/40
                focus:border-red-500 focus:ring-2 focus:ring-red-400/20
                dark:border-red-500/50 dark:bg-red-950/30
                dark:text-slate-100
                dark:focus:border-red-400 dark:focus:ring-red-400/20
              `
              : `
                border-white/70 bg-white/35
                hover:bg-white/45
                focus:border-blue-400/60 focus:bg-white/55
                focus:ring-2 focus:ring-blue-400/20
                dark:border-slate-600/70 dark:bg-slate-800/50
                dark:text-slate-100
                dark:hover:border-slate-500 dark:hover:bg-slate-800/70
                dark:focus:border-[#78B5C0] dark:focus:bg-slate-800/80
                dark:focus:ring-[#367F91]/30
              `
          }
        `}
      />

      {/* Validation Error */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default DateInput;
