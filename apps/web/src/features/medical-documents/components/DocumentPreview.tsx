
"use client";

import { useEffect, useState } from "react";

interface DocumentPreviewProps {
  file: File | null;
}

export default function DocumentPreview({
  file,
}: DocumentPreviewProps) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!file) return null;

  const isPdf = file.type === "application/pdf";
  const isImage = file.type.startsWith("image/");

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="font-semibold text-slate-900">
            Document preview
          </h2>
          <p className="mt-1 truncate text-sm text-slate-500">
            {file.name}
          </p>
        </div>

        <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
          Local preview · Not uploaded
        </span>
      </div>

      <div className="bg-slate-100 p-3 sm:p-5">
        {previewUrl && isPdf && (
          <iframe
            src={previewUrl}
            title={`Preview of ${file.name}`}
            className="h-[600px] w-full rounded-lg border border-slate-200 bg-white"
          />
        )}

        {previewUrl && isImage && (
          <div className="flex min-h-72 items-center justify-center">
            <img
              src={previewUrl}
              alt={`Preview of ${file.name}`}
              className="max-h-[600px] max-w-full rounded-lg object-contain"
            />
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 px-5 py-3">
        <p className="text-xs leading-5 text-slate-500">
          This preview uses a temporary local browser URL. The original
          file has not been sent to a server or added to your records.
        </p>
      </div>
    </section>
  );
}
