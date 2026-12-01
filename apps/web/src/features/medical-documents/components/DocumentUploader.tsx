
"use client";

import { useRef, useState } from "react";

interface DocumentUploaderProps {
  onFileSelected: (file: File | null) => void;
}

const ACCEPTED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

const MAX_FILE_SIZE = 20 * 1024 * 1024;

export default function DocumentUploader({
  onFileSelected,
}: DocumentUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function handleFile(file?: File) {
    setError("");

    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please select a PDF, JPG or PNG document.");
      onFileSelected(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("The selected file exceeds the 20 MB limit.");
      onFileSelected(null);
      return;
    }

    onFileSelected(file);
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <h2 className="text-xl font-semibold text-slate-900">
        Add a medical document
      </h2>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        Select an existing medical report, prescription, laboratory
        result or other health-related document.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        className="hidden"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-6 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center transition-colors hover:border-teal-500 hover:bg-teal-50/40"
      >
        <span className="text-sm font-semibold text-slate-800">
          Choose a document
        </span>
        <span className="mt-2 text-xs text-slate-500">
          PDF, JPG or PNG · Maximum 20 MB
        </span>
      </button>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <p className="mt-4 text-xs leading-5 text-slate-500">
        Selecting a document does not upload it. Secure storage and
        processing will be handled by the Health backend.
      </p>
    </section>
  );
}
