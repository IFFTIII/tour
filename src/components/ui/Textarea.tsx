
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
    <div className={`w-full min-w-0 ${className}`}>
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
          block w-full min-w-0 resize-y rounded-xl border
          px-4 py-3
          text-sm leading-6 text-slate-800
          shadow-sm outline-none
          backdrop-blur-xl
          transition-all duration-300
          placeholder:text-slate-400
          disabled:cursor-not-allowed
          disabled:border-slate-200
          disabled:bg-slate-100/70
          disabled:text-slate-400
          ${
            error
              ? "border-red-400/70 bg-red-50/50 focus:border-red-500 focus:ring-2 focus:ring-red-100/70"
              : "border-white/70 bg-white/35 hover:bg-white/45 focus:border-blue-400/70 focus:bg-white/55 focus:ring-2 focus:ring-blue-100/70"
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
            className="ml-auto shrink-0 text-xs text-slate-500"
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
