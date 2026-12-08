
import { useId } from "react";

export type TextInputType =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "date"
  | "password";

export interface TextInputProps {
  label: string;
  name?: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: TextInputType;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  className?: string;
  min?: string | number;
  max?: string | number;
  step?: string | number;
}

function TextInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  error,
  required = false,
  disabled = false,
  autoComplete,
  className = "",
  min,
  max,
  step,
}: TextInputProps) {
  const generatedId = useId();
  const inputId = name || generatedId;

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
        min={min}
        max={max}
        step={step}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`
          w-full rounded-xl border bg-white px-4 py-2.5
          text-sm text-slate-900 outline-none transition
          placeholder:text-slate-400
          focus:border-blue-500 focus:ring-2 focus:ring-blue-100
          disabled:cursor-not-allowed disabled:bg-slate-100
          disabled:text-slate-500
          ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
              : "border-slate-200"
          }
          ${className}
        `}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          className="mt-1.5 text-xs text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default TextInput;
