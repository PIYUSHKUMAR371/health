
export type MedicalHistoryEntry = {
  id: string;
  title: string;
  description?: string;
  eventDate: string | null;
  datePrecision: "exact" | "month" | "year" | "estimated" | "unknown";
  origin:
    | "patient_entered"
    | "clinician_entered"
    | "document_import"
    | "external_integration";
  reviewStatus:
    | "pending_review"
    | "reviewed"
    | "verified"
    | "rejected";
};

interface MedicalHistoryProps {
  records?: MedicalHistoryEntry[];
}

const statusStyles: Record<string, string> = {
  pending_review: "bg-amber-50 text-amber-700",
  reviewed: "bg-blue-50 text-blue-700",
  verified: "bg-teal-50 text-teal-700",
  rejected: "bg-red-50 text-red-700",
};

const statusLabels: Record<string, string> = {
  pending_review: "Pending review",
  reviewed: "Reviewed",
  verified: "Clinician verified",
  rejected: "Rejected",
};

const originLabels: Record<string, string> = {
  patient_entered: "Patient entered",
  clinician_entered: "Clinician entered",
  document_import: "Imported from document",
  external_integration: "External integration",
};

function formatEventDate(
  value: string | null,
  precision: MedicalHistoryEntry["datePrecision"]
) {
  if (!value || precision === "unknown") {
    return "Date not available";
  }

  if (precision === "year" || precision === "month") {
    return value;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);

  return precision === "estimated"
    ? `Approximately ${formatted}`
    : formatted;
}

export default function MedicalHistory({
  records = [],
}: MedicalHistoryProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div>
        <p className="text-sm font-medium text-teal-700">
          HEALTH RECORDS
        </p>

        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          Medical history
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          A record of your medical conditions, diagnoses and past
          procedures, with their sources and review status.
        </p>
      </div>

      {records.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl text-slate-400">
            +
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">
            No medical history recorded
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Medical history entries will appear here when you add
            information or import records. Missing information does
            not mean that a condition or event never existed.
          </p>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-slate-100">
          {records.map((record) => (
            <article key={record.id} className="py-5 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900">
                    {record.title}
                  </h3>

                  {record.description && (
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {record.description}
                    </p>
                  )}
                </div>

                <span
                  className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyles[record.reviewStatus]
                  }`}
                >
                  {statusLabels[record.reviewStatus]}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>
                  Event date:{" "}
                  {formatEventDate(
                    record.eventDate,
                    record.datePrecision
                  )}
                </span>

                <span>
                  Source: {originLabels[record.origin]}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
