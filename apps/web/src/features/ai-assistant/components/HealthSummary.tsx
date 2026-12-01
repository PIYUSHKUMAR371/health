
"use client";

import type { AISourceReference } from "../types";

export type HealthSummarySection = {
  id: string;
  title: string;
  content: string;
  sources: AISourceReference[];
};

export type HealthSummaryStatus =
  | "not_available"
  | "generating"
  | "ready"
  | "failed"
  | "needs_review";

interface HealthSummaryProps {
  sections?: HealthSummarySection[];
  status?: HealthSummaryStatus;
  generatedAt?: string | null;
  error?: string | null;
  onOpenSource?: (sourceId: string) => void;
  onRefresh?: () => void;
}

const statusLabels: Record<HealthSummaryStatus, string> = {
  not_available: "Not available",
  generating: "Generating",
  ready: "Available",
  failed: "Generation failed",
  needs_review: "Needs review",
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function HealthSummary({
  sections = [],
  status = "not_available",
  generatedAt = null,
  error = null,
  onOpenSource,
  onRefresh,
}: HealthSummaryProps) {
  const hasSummary =
    sections.length > 0 &&
    (status === "ready" || status === "needs_review");

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="text-sm font-medium text-teal-700">
            AI-ASSISTED HEALTH INTELLIGENCE
          </p>

          <h2 className="mt-2 text-xl font-semibold text-slate-900">
            Health summary
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            A structured overview of your available health information,
            with references to its original sources.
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

      {/* Summary content */}
      {hasSummary ? (
        <div className="space-y-4">
          {sections.map((section) => (
            <article
              key={section.id}
              className="rounded-xl border border-slate-200 p-4 sm:p-5"
            >
              <h3 className="font-semibold text-slate-900">
                {section.title}
              </h3>

              <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                {section.content}
              </p>

              {section.sources.length > 0 && (
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-500">
                    Source references
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {section.sources.map((source) => (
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
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          {status === "generating" ? (
            <>
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-teal-700" />

              <h3 className="mt-4 font-semibold text-slate-800">
                Preparing your health summary
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Available health information is being processed.
              </p>
            </>
          ) : status === "failed" ? (
            <>
              <h3 className="font-semibold text-slate-800">
                Summary could not be generated
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {error || "The summary service encountered an error."}
              </p>
            </>
          ) : (
            <>
              <h3 className="font-semibold text-slate-800">
                No health summary available yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                A health summary can be prepared when authorized,
                sufficiently complete health information is available.
                Missing information will not be treated as evidence
                that a condition or event never existed.
              </p>
            </>
          )}
        </div>
      )}

      {/* Metadata and actions */}
      <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
        <div>
          {generatedAt && (
            <p className="text-xs text-slate-500">
              Last generated: {formatDate(generatedAt)}
            </p>
          )}

          <p className="mt-1 text-xs leading-5 text-slate-400">
            AI-assisted information must be checked against its
            underlying records and sources.
          </p>
        </div>

        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={status === "generating"}
            className="w-fit rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "generating"
              ? "Generating..."
              : "Refresh summary"}
          </button>
        )}
      </div>

      {status === "needs_review" && hasSummary && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm leading-6 text-amber-800">
            This AI-generated summary requires review. It has not
            been clinically verified or approved by a clinician.
          </p>
        </div>
      )}
    </section>
  );
}
