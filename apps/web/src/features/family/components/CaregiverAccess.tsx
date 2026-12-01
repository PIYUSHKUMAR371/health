
"use client";

import type {
  FamilyAccessGrant,
  FamilyPermission,
} from "../types";

interface CaregiverAccessProps {
  grants: FamilyAccessGrant[];
  caregiverNames?: Record<string, string>;
  onRevoke?: (grantId: string) => void;
}

const permissionLabels: Record<FamilyPermission, string> = {
  view_profile: "View profile",
  view_medical_records: "View medical records",
  view_medications: "View medications",
  view_appointments: "View appointments",
  manage_appointments: "Manage appointments",
  upload_documents: "Upload documents",
  manage_care: "Manage care",
};

const roleLabels: Record<FamilyAccessGrant["role"], string> = {
  owner: "Owner",
  guardian: "Guardian",
  caregiver: "Caregiver",
  coordinator: "Care coordinator",
  emergency_contact: "Emergency contact",
};

const statusStyles: Record<FamilyAccessGrant["status"], string> = {
  pending: "bg-amber-50 text-amber-700",
  active: "bg-teal-50 text-teal-700",
  revoked: "bg-red-50 text-red-700",
  expired: "bg-slate-100 text-slate-600",
};

const statusLabels: Record<FamilyAccessGrant["status"], string> = {
  pending: "Pending",
  active: "Active",
  revoked: "Revoked",
  expired: "Expired",
};

function formatDate(date?: string) {
  if (!date) return "Not specified";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export default function CaregiverAccess({
  grants,
  caregiverNames = {},
  onRevoke,
}: CaregiverAccessProps) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Caregiver access
        </h2>

        <p className="mt-1 text-sm leading-6 text-slate-500">
          Review who has access to family health information and the
          permissions associated with each access grant.
        </p>
      </div>

      {grants.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          <h3 className="font-semibold text-slate-800">
            No access grants available
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Authorized caregivers and their permissions will appear here
            once access relationships have been established.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {grants.map((grant) => (
            <article
              key={grant.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {caregiverNames[grant.grantedToUserId] ??
                      "Caregiver identity unavailable"}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {roleLabels[grant.role]}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[grant.status]}`}
                >
                  {statusLabels[grant.status]}
                </span>
              </div>

              <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    ACCESS GRANTED
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {formatDate(grant.grantedAt)}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    ACCESS EXPIRY
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {formatDate(grant.expiresAt)}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-slate-400">
                  PERMISSIONS
                </p>

                {grant.permissions.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-500">
                    No permissions specified.
                  </p>
                ) : (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {grant.permissions.map((permission) => (
                      <li
                        key={permission}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"
                      >
                        {permissionLabels[permission]}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {grant.status === "active" && onRevoke && (
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onRevoke(grant.id)}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                  >
                    Request access revocation
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
