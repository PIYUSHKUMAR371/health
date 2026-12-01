
import type { MedicalDocumentSummary } from "../types";
interface DocumentListProps {
  documents?: MedicalDocumentSummary[];
}

export default function DocumentList({
  documents = [],
}: DocumentListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Your document library
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your medical documents, reports and uploaded files.
          </p>
        </div>

        <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {documents.length} documents
        </span>
      </div>

      {documents.length === 0 ? (
        <div className="flex flex-col items-center py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path
                d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 3.75v4h4M9 13h6M9 16.5h6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">
            No documents in your library yet
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Documents will appear here after they have been securely
            uploaded and saved to your health account.
          </p>
        </div>
      ) : null}
    </section>
  );
}
