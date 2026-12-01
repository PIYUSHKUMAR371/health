
"use client";

import type { FamilyMember } from "../types";

interface FamilyMemberCardProps {
  member: FamilyMember;
  onView?: (memberId: string) => void;
  onEdit?: (memberId: string) => void;
}

const relationshipLabels: Record<FamilyMember["relationship"], string> = {
  self: "Self",
  spouse: "Spouse",
  parent: "Parent",
  child: "Child",
  sibling: "Sibling",
  grandparent: "Grandparent",
  grandchild: "Grandchild",
  other: "Other",
};

const statusStyles: Record<FamilyMember["status"], string> = {
  active: "bg-teal-50 text-teal-700",
  pending: "bg-amber-50 text-amber-700",
  inactive: "bg-slate-100 text-slate-600",
};

const statusLabels: Record<FamilyMember["status"], string> = {
  active: "Active",
  pending: "Pending",
  inactive: "Inactive",
};

function formatDateOfBirth(date?: string) {
  if (!date) return "Not provided";

  const parts = date.split("-");

  if (parts.length !== 3) return "Date unavailable";

  const [year, month, day] = parts.map(Number);

  const parsedDate = new Date(year, month - 1, day);

  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.getFullYear() !== year ||
    parsedDate.getMonth() !== month - 1 ||
    parsedDate.getDate() !== day
  ) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export default function FamilyMemberCard({
  member,
  onView,
  onEdit,
}: FamilyMemberCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-teal-200 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-teal-50 text-sm font-semibold text-teal-700">
            {member.profileImageUrl ? (
              <img
                src={member.profileImageUrl}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              member.displayName
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase()
            )}
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900">
              {member.displayName}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {relationshipLabels[member.relationship]}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[member.status]}`}
        >
          {statusLabels[member.status]}
        </span>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs font-medium text-slate-400">
          DATE OF BIRTH
        </p>

        <p className="mt-1 text-sm text-slate-700">
          {formatDateOfBirth(member.dateOfBirth)}
        </p>
      </div>

      {(onView || onEdit) && (
        <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
          {onView && (
            <button
              type="button"
              onClick={() => onView(member.id)}
              className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              View profile
            </button>
          )}

          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(member.id)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Edit
            </button>
          )}
        </div>
      )}
    </article>
  );
}
