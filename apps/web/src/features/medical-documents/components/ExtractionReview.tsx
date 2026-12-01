
"use client";

import { useEffect, useState } from "react";
import type { ExtractedDocument, ExtractedField } from "../types";


interface ExtractionReviewProps {
  extraction: ExtractedDocument | null;
  onConfirm?: (fields: ExtractedField[]) => void;
  onReject?: () => void;
}

export default function ExtractionReview({
  extraction,
  onConfirm,
  onReject,
}: ExtractionReviewProps) {
  const [fields, setFields] = useState<ExtractedField[]>([]);

  useEffect(() => {
    setFields(extraction?.fields ?? []);
  }, [extraction]);

  function updateField(id: string, value: string) {
    setFields((current) =>
      current.map((field) =>
        field.id === id ? { ...field, value } : field
      )
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div>
        <p className="text-sm font-medium text-teal-700">
          DOCUMENT INTELLIGENCE
        </p>

        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          Extraction review
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Review information extracted from your medical documents
          before adding it to your health records.
        </p>
      </div>

      {!extraction ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <h3 className="font-semibold text-slate-800">
            No extracted information available
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Document extraction has not been connected yet.
            Once the processing service is available, extracted
            information will appear here for your review.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              SOURCE DOCUMENT
            </p>
            <p className="mt-1 break-all text-sm font-semibold text-slate-800">
              {extraction.documentName}
            </p>
          </div>

          <div className="mt-5 space-y-4">
            {fields.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={`extracted-${field.id}`}
                  className="text-sm font-medium text-slate-700"
                >
                  {field.label}
                </label>

                <input
                  id={`extracted-${field.id}`}
                  value={field.value}
                  onChange={(event) =>
                    updateField(field.id, event.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

                {field.sourceText && (
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Source text: {field.sourceText}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm leading-6 text-amber-800">
              Review extracted information carefully. Patient confirmation
              does not constitute clinical verification by a doctor.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={!onConfirm}
              onClick={() => onConfirm?.(fields)}
              className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm information
            </button>

            <button
              type="button"
              disabled={!onReject}
              onClick={() => onReject?.()}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Reject extraction
            </button>
          </div>
        </>
      )}
    </section>
  );
}
