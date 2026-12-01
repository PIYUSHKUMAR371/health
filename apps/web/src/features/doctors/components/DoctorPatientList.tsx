
import Link from "next/link";

export default function DoctorPatientList() {
  return (
    <main className="space-y-8">
      <section className="space-y-2">
        <p className="text-sm font-medium text-teal-600">
          Doctor workspace
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          My patients
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Access patient records that have been assigned or explicitly shared
          with you. Patient access is governed by permissions and consent.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Patient records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your authorized patient list.
            </p>
          </div>

          <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            No patient data connected
          </span>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M14 3.13a4 4 0 0 1 0 7.75M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
              />
            </svg>
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-800">
            No patient records available yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Patients will appear here when a valid assignment or authorized
            sharing relationship has been established.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Patient privacy and access
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          A doctor's account does not automatically grant access to anyone's
          health information. Access must be explicitly authorized, limited
          to its permitted purpose, and auditable. These controls will be
          enforced by the backend.
        </p>
      </section>

      <div>
        <Link
          href="/doctor/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          <span aria-hidden="true">←</span>
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}
