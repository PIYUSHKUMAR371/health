

import type { HealthTimelineEvent } from "../types";

interface TimelineEventProps {
  event: HealthTimelineEvent;
}

const categoryLabels: Record<HealthTimelineEvent["category"], string> = {
  consultation: "Consultation",
  diagnosis: "Diagnosis",
  medication: "Medication",
  allergy: "Allergy",
  laboratory: "Laboratory",
  imaging: "Imaging",
  procedure: "Procedure",
  immunization: "Immunization",
  screening: "Screening",
  other: "Other health event",
};

const reviewLabels: Record<HealthTimelineEvent["reviewStatus"], string> = {
  pending_review: "Pending review",
  reviewed: "Reviewed",
  verified: "Clinician verified",
  rejected: "Rejected",
};

const reviewStyles: Record<HealthTimelineEvent["reviewStatus"], string> = {
  pending_review: "bg-amber-50 text-amber-700",
  reviewed: "bg-blue-50 text-blue-700",
  verified: "bg-teal-50 text-teal-700",
  rejected: "bg-red-50 text-red-700",
};

const originLabels: Record<HealthTimelineEvent["origin"], string> = {
  patient_entered: "Patient entered",
  clinician_entered: "Clinician entered",
  document_import: "Imported document",
  external_integration: "External integration",
};

function formatEventDate(
  value: string | null,
  precision: HealthTimelineEvent["datePrecision"]
) {
  if (!value || precision === "unknown") {
    return "Date not available";
  }

  if (precision === "year") {
    return value.slice(0, 4);
  }

  if (precision === "month") {
    const [year, month] = value.split("-").map(Number);

    if (!year || !month || month < 1 || month > 12) {
      return value;
    }

    return new Intl.DateTimeFormat("en-IN", {
      month: "long",
      year: "numeric",
    }).format(new Date(year, month - 1, 1));
  }

  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = dateOnly
    ? new Date(`${value}T00:00:00`)
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  return precision === "estimated"
    ? `Approximately ${formatted}`
    : formatted;
}

export default function TimelineEvent({ event }: TimelineEventProps) {
  return (
    <article className="relative pl-8">
      <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-teal-600 bg-white" />

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <p className="text-xs font-medium text-teal-700">
              {categoryLabels[event.category]}
            </p>

            <h3 className="mt-1 font-semibold text-slate-900">
              {event.title}
            </h3>

            {event.description && (
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {event.description}
              </p>
            )}
          </div>

          <span
            className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-medium ${reviewStyles[event.reviewStatus]}`}
          >
            {reviewLabels[event.reviewStatus]}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>{formatEventDate(event.eventDate, event.datePrecision)}</span>
          <span>Source: {originLabels[event.origin]}</span>
        </div>
      </div>
    </article>
  );
}
