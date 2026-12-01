
"use client";

import { useState } from "react";

interface SearchBarProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  disabled = false,
  className = "",
  ariaLabel = "Search",
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState("");

  const searchValue = value ?? internalValue;

  function handleChange(nextValue: string) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onChange(nextValue);
  }

  function clearSearch() {
    handleChange("");
  }

  return (
    <div
      className={`flex min-h-11 w-full items-center gap-3 rounded-xl border border-[#e6ece9] bg-white px-4 transition-colors focus-within:border-[#087e75] focus-within:ring-2 focus-within:ring-[#087e75]/10 ${
        disabled ? "cursor-not-allowed opacity-60" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5 shrink-0 text-[#82918a]"
        aria-hidden="true"
      >
        <circle
          cx="10.8"
          cy="10.8"
          r="6.8"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="m16 16 4 4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>

      <input
        type="search"
        value={searchValue}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#203632] outline-none placeholder:text-[#a0aca6] disabled:cursor-not-allowed"
      />

      {searchValue && !disabled && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="Clear search"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#82918a] transition-colors hover:bg-[#f2f7f4] hover:text-[#31594d]"
        >
          ✕
        </button>
      )}
    </div>
  );
}
