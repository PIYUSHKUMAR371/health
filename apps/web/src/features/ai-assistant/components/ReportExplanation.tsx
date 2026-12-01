
"use client";

import type { AISourceReference } from "../types";

export type ReportFindingImportance =
  | "informational"
  | "attention"
  | "important"
  | "unspecified";

export interface ReportFinding {
  id: string;
  title: string;
  explanation: string;
  importance: ReportFindingImportance;
  sources: AISourceReference[];
}

export type ReportExplanationStatus =
  | "not_available"
  | "processing"
  | "ready"
  | "failed"
  | "needs_review";

interface ReportExplanationProps {
  documentName?: string | null;
  overview?: string | null;
  findings?: ReportFinding[];
  status?: ReportExplanationStatus;
  limitations?: string[];
  error?: string | null;
  onOpenSource?: (sourceId: string) => void;
  onRetry?: () => void;
}

const importanceLabels: Record<ReportFindingImportance, string> = {
  informational: "Informational",
  attention: "Attention",
  important: "Important",
  unspecified: "Not classified",
};

const statusLabels: Record<ReportExplanationStatus, string> = {
  not_available: "Not available",
  processing: "Processing",
  ready: "Available",
  failed: "Failed",
  needs_review: "Needs review",
};

export default function ReportExplanation({
  documentName = null,
  overview = null,
  findings = [],
  status = "not_available",
  limitations = [],
  error = null,
  onOpenSource,
  onRetry,
}: ReportExplanationProps) {
  const hasExplanation =
    status === "ready" || status === "needs_review";

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="text-sm font-medium text-teal-700">
            DOCUMENT INTELLIGENCE
          </p>

          <h2 className="mt-2 text-xl font-semibold text-slate-900">
            Report explanation
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Understand medical report terminology and findings
            through source-referenced explanations.
          </p>
        </div>

        <span
          className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
            status === "ready"
              ? "bg-emerald-50 text-emerald-700"
              : status === "failed"
                ? "bg-red-50 text-red-700"
                : status === "needs_review"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-slate-100 text-slate-600"
          }`}
        >
          {statusLabels[status]}
        </span>
      </div>

      {/* Document identity */}
      {documentName && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Source document
          </p>

          <p className="mt-1 break-all text-sm font-semibold text-slate-800">
            {documentName}
          </p>
        </div>
      )}

      {/* Explanation content */}
      {hasExplanation ? (
        <div className="space-y-5">
          {overview && (
            <div>
              <h3 className="font-semibold text-slate-900">
                Overall explanation
              </h3>

              <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                {overview}
              </p>
            </div>
          )}

          {findings.length > 0 ? (
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">
                Report findings
              </h3>

              {findings.map((finding) => (
                <article
                  key={finding.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h4 className="font-semibold text-slate-800">
                      {finding.title}
                    </h4>

                    <span className="w-fit rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {importanceLabels[finding.importance]}
                    </span>
                  </div>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                    {finding.explanation}
                  </p>

                  {finding.sources.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <p className="text-xs font-semibold text-slate-500">
                        Original sources
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {finding.sources.map((source) => (
                          <button
                            key={source.id}
                            type="button"
                            disabled={!onOpenSource}
                            onClick={() => onOpenSource?.(source.id)}
                            className="rounded-lg border border-teal-100 bg-teal-50 px-3 py-2 text-left text-xs font-medium text-teal-800 transition hover:bg-teal-100 disabled:cursor-default disabled:opacity-70"
                          >
                            {source.documentName}
                            {source.pageNumber
                              ? ` · Page ${source.pageNumber}`
                              : ""}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
              No individual findings have been provided.
            </p>
          )}

          {limitations.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <h3 className="font-semibold text-amber-900">
                Limitations and uncertainties
              </h3>

              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-amber-800">
                {limitations.map((limitation, index) => (
                  <li key={`${index}-${limitation}`}>
                    {limitation}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          {status === "processing" ? (
            <>
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-teal-700" />

              <h3 className="mt-4 font-semibold text-slate-800">
                Preparing report explanation
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                The document explanation is being processed.
              </p>
            </>
          ) : status === "failed" ? (
            <>
              <h3 className="font-semibold text-slate-800">
                Explanation unavailable
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {error || "The explanation service encountered an error."}
              </p>

              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  Try again
                </button>
              )}
            </>
          ) : (
            <>
              <h3 className="font-semibold text-slate-800">
                No report explanation available
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Select an eligible medical document and connect the
                document intelligence service to generate a
                source-referenced explanation.
              </p>
            </>
          )}
        </div>
      )}

      {/* Safety notice */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-xs leading-6 text-slate-500">
          Explanations are intended to help you understand medical
          terminology. They do not establish a diagnosis, replace
          clinical interpretation or recommend treatment.
          Always discuss important findings with an appropriately
          qualified healthcare professional.
        </p>
      </div>
    </section>
  );
}
