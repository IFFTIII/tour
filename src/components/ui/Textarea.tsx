
import { useId } from "react";

interface TextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  error?: string;
  placeholder?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  className?: string;
}

function Textarea({
  label,
  value,
  onChange,
  rows = 4,
  error,
  placeholder,
  name,
  required = false,
  disabled = false,
  maxLength,
  className = "",
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = `textarea-${generatedId}`;
  const errorId = `${textareaId}-error`;

  return (
    <div className={`w-full ${className}`}>
      <label
        htmlFor={textareaId}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`
          w-full resize-y rounded-xl border
          bg-white px-4 py-3
          text-sm leading-6 text-slate-800
          shadow-sm outline-none
          transition-all duration-200
          placeholder:text-slate-400
          disabled:cursor-not-allowed
          disabled:bg-slate-100
          disabled:text-slate-400
          ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              : "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          }
        `}
      />

      <div className="mt-1.5 flex items-start justify-between gap-3">
        {error ? (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-red-600"
          >
            {error}
          </p>
        ) : (
          <span />
        )}

        {maxLength !== undefined && (
          <p
            className="ml-auto shrink-0 text-xs text-slate-400"
            aria-live="polite"
          >
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}

export default Textarea;
