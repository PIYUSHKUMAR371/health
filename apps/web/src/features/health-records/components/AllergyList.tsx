
export type AllergyRecord = {
  id: string;
  substance: string;
  reaction?: string;
  severity: "mild" | "moderate" | "severe" | "unknown";
  allergyStatus:
    | "confirmed"
    | "suspected"
    | "ruled_out";
  recordedDate: string | null;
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

interface AllergyListProps {
  allergies?: AllergyRecord[];
}

const severityStyles: Record<string, string> = {
  mild: "bg-emerald-50 text-emerald-700",
  moderate: "bg-amber-50 text-amber-700",
  severe: "bg-red-50 text-red-700",
  unknown: "bg-slate-100 text-slate-600",
};

const allergyStatusLabels: Record<string, string> = {
  confirmed: "Confirmed",
  suspected: "Suspected",
  ruled_out: "Ruled out",
};

const reviewLabels: Record<string, string> = {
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

function formatDate(value: string | null) {
  if (!value) return "Date not recorded";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function AllergyList({
  allergies = [],
}: AllergyListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div>
        <p className="text-sm font-medium text-teal-700">
          HEALTH RECORDS
        </p>

        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          Allergies and sensitivities
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Keep a record of known or suspected allergies,
          reactions and their review status.
        </p>
      </div>

      {allergies.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl text-slate-400">
            +
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">
            No allergy information recorded
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Allergy information has not been provided or imported
            yet. This does not mean that no allergies exist.
          </p>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-slate-100">
          {allergies.map((allergy) => (
            <article key={allergy.id} className="py-5 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {allergy.substance}
                  </h3>

                  {allergy.reaction && (
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Reaction: {allergy.reaction}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                      severityStyles[allergy.severity]
                    }`}
                  >
                    {allergy.severity === "unknown"
                      ? "Severity unknown"
                      : `${allergy.severity.charAt(0).toUpperCase()}${allergy.severity.slice(1)} severity`}
                  </span>

                  <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {allergyStatusLabels[allergy.allergyStatus]}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>
                  Recorded: {formatDate(allergy.recordedDate)}
                </span>

                <span>
                  Source: {originLabels[allergy.origin]}
                </span>

                <span>
                  Review: {reviewLabels[allergy.reviewStatus]}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
