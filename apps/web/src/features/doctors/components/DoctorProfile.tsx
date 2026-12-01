
import type { Doctor } from "../types";

interface DoctorProfileProps {
  doctor: Doctor;
  onRequestAppointment?: (doctorId: string) => void;
}

const verificationLabels: Record<Doctor["verificationStatus"], string> = {
  not_submitted: "Verification not submitted",
  pending: "Verification pending",
  under_review: "Verification under review",
  verified: "Registration verified",
  rejected: "Verification rejected",
  needs_more_information: "Additional information required",
};

const availabilityLabels: Record<Doctor["availability"], string> = {
  available: "Available",
  busy: "Currently busy",
  scheduled: "Scheduled",
  offline: "Offline",
};

export default function DoctorProfile({
  doctor,
  onRequestAppointment,
}: DoctorProfileProps) {
  const initials = doctor.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-2xl font-semibold text-teal-700"
            aria-hidden="true"
          >
            {initials || "DR"}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-semibold text-slate-900">
              {doctor.name}
            </h1>

            <p className="mt-1 text-base text-slate-600">
              {doctor.specialty}
            </p>

            {doctor.qualification && (
              <p className="mt-2 text-sm text-slate-500">
                {doctor.qualification}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              <span
                className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                  doctor.verificationStatus === "verified"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {verificationLabels[doctor.verificationStatus]}
              </span>

              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                {availabilityLabels[doctor.availability]}
              </span>
            </div>
          </div>
        </div>

        {doctor.biography && (
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h2 className="font-semibold text-slate-900">
              About
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600">
              {doctor.biography}
            </p>
          </div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">
            Professional information
          </h2>

          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-xs text-slate-500">Specialty</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {doctor.specialty}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-slate-500">Experience</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {doctor.experienceYears !== undefined
                  ? `${doctor.experienceYears} years`
                  : "Not provided"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-slate-500">Location</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {doctor.location || "Not provided"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">
            Qualifications
          </h2>

          {doctor.qualifications && doctor.qualifications.length > 0 ? (
            <ul className="mt-4 space-y-4">
              {doctor.qualifications.map((qualification, index) => (
                <li key={`${qualification.degree}-${index}`}>
                  <p className="text-sm font-medium text-slate-800">
                    {qualification.degree}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {qualification.institution}
                  </p>
                  {qualification.yearOfCompletion !== undefined && (
                    <p className="mt-1 text-xs text-slate-500">
                      Completed {qualification.yearOfCompletion}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              No additional qualification details have been provided.
            </p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">
          Consultation
        </h2>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-slate-500">
              Consultation fee
            </p>
            <p className="mt-1 text-xl font-semibold text-slate-900">
              {doctor.consultationFee !== undefined
                ? `₹${doctor.consultationFee}`
                : "Not provided"}
            </p>
          </div>

          <button
            type="button"
            disabled={
              !onRequestAppointment ||
              doctor.verificationStatus !== "verified"
            }
            onClick={() => onRequestAppointment?.(doctor.id)}
            className="min-h-11 rounded-xl bg-teal-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Request appointment
          </button>
        </div>

        {doctor.verificationStatus !== "verified" && (
          <p className="mt-3 text-xs text-slate-500">
            Appointment requests are unavailable until the doctor's
            registration has been verified.
          </p>
        )}
      </div>
    </section>
  );
}
