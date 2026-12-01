
export type MedicationRecord = {
  id: string;
  name: string;
  dosage?: string;
  frequency?: string;
  instructions?: string;
  startDate: string | null;
  endDate: string | null;
  status: "active" | "completed" | "discontinued" | "unknown";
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

interface MedicationListProps {
  medications?: MedicationRecord[];
}

const statusStyles: Record<string, string> = {
  active: "bg-teal-50 text-teal-700",
  completed: "bg-blue-50 text-blue-700",
  discontinued: "bg-slate-100 text-slate-600",
  unknown: "bg-amber-50 text-amber-700",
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
  if (!value) return "Not recorded";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function MedicationList({
  medications = [],
}: MedicationListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div>
        <p className="text-sm font-medium text-teal-700">
          HEALTH RECORDS
        </p>

        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          Medications
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Keep track of prescribed and recorded medications,
          their instructions and treatment history.
        </p>
      </div>

      {medications.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl text-slate-400">
            +
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">
            No medications recorded
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Medication information will appear here when you add
            it or import a prescription. No medication status is
            assumed when information is unavailable.
          </p>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-slate-100">
          {medications.map((medication) => (
            <article key={medication.id} className="py-5 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {medication.name}
                  </h3>

                  {medication.dosage && (
                    <p className="mt-1 text-sm text-slate-600">
                      Dosage: {medication.dosage}
                    </p>
                  )}

                  {medication.frequency && (
                    <p className="mt-1 text-sm text-slate-600">
                      Frequency: {medication.frequency}
                    </p>
                  )}

                  {medication.instructions && (
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {medication.instructions}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                      statusStyles[medication.status]
                    }`}
                  >
                    {medication.status === "unknown"
                      ? "Status unknown"
                      : medication.status.charAt(0).toUpperCase() +
                        medication.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>
                  Start: {formatDate(medication.startDate)}
                </span>

                <span>
                  End: {formatDate(medication.endDate)}
                </span>

                <span>
                  Source: {originLabels[medication.origin]}
                </span>

                <span>
                  Review: {reviewLabels[medication.reviewStatus]}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
