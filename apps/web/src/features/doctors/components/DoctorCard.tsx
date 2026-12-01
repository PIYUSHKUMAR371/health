

import Link from "next/link";
import type { Doctor } from "../types";

interface DoctorCardProps {
  doctor: Doctor;
}

const verificationLabels: Record<Doctor["verificationStatus"], string> = {
  not_submitted: "Not verified",
  pending: "Verification pending",
  under_review: "Under review",
  verified: "Verified",
  rejected: "Verification rejected",
  needs_more_information: "More information required",
};

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const initials = doctor.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-lg font-semibold text-teal-700"
          aria-hidden="true"
        >
          {initials || "DR"}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-900">
            {doctor.name}
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            {doctor.specialty}
          </p>

          {doctor.qualification && (
            <p className="mt-1 text-sm text-slate-500">
              {doctor.qualification}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                doctor.verificationStatus === "verified"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {verificationLabels[doctor.verificationStatus]}
            </span>

            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {doctor.availability.replace("_", " ")}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-500">Experience</p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {doctor.experienceYears !== undefined
              ? `${doctor.experienceYears} years`
              : "Not provided"}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Consultation fee</p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {doctor.consultationFee !== undefined
              ? `₹${doctor.consultationFee}`
              : "Not provided"}
          </p>
        </div>

        {doctor.location && (
          <div className="col-span-2">
            <p className="text-xs text-slate-500">Location</p>
            <p className="mt-1 text-sm text-slate-700">
              {doctor.location}
            </p>
          </div>
        )}
      </div>

      <div className="mt-5">
        <Link
          href={`/patient/doctors/${encodeURIComponent(doctor.id)}`}
          className="flex min-h-11 w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          View doctor profile
        </Link>
      </div>
    </article>
  );
}
