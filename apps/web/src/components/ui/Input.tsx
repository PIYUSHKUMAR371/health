
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export default function Input({
  label,
  hint,
  error,
  id,
  name,
  required,
  disabled,
  className = "",
  containerClassName = "",
  ...props
}: InputProps) {
  const inputId = id || name;
  const hintId = inputId ? `${inputId}-hint` : undefined;
  const errorId = inputId ? `${inputId}-error` : undefined;

  const describedBy = [
    hint && !error ? hintId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-semibold text-[#29443c]"
        >
          {label}
          {required && (
            <span className="ml-1 text-[#c83e4d]" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`min-h-11 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#203632] outline-none transition-colors placeholder:text-[#a0aca6] focus:border-[#087e75] focus:ring-2 focus:ring-[#087e75]/10 disabled:cursor-not-allowed disabled:bg-[#f2f5f3] disabled:text-[#98a49e] ${
          error
            ? "border-[#c83e4d] focus:border-[#c83e4d] focus:ring-[#c83e4d]/10"
            : "border-[#e6ece9]"
        } ${className}`}
        {...props}
      />

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-xs text-[#c83e4d]"
        >
          {error}
        </p>
      ) : hint ? (
        <p
          id={hintId}
          className="mt-2 text-xs leading-relaxed text-[#82918a]"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
