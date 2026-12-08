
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
    <div className="w-full">
      {/* Input label */}
      <label
        htmlFor={inputId}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {/* Date field */}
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
          w-full rounded-xl border bg-white px-4 py-3
          text-sm text-slate-800 shadow-sm outline-none
          transition-all duration-200
          focus:ring-2 focus:ring-offset-1
          disabled:cursor-not-allowed disabled:bg-slate-100
          disabled:text-slate-400
          ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-200"
              : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
          }
        `}
      />

      {/* Validation error */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default DateInput;
