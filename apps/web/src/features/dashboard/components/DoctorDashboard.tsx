
import Link from "next/link";

const workspaceLinks = [
  {
    title: "My Patients",
    description: "View patients you are authorized to access and manage their care.",
    href: "/doctor/patients",
    action: "View patients",
  },
  {
    title: "Consultations",
    description: "Manage your consultation schedule and clinical interactions.",
    href: "/doctor/consultations",
    action: "View consultations",
  },
];

export default function DoctorDashboard() {
  return (
    <main className="space-y-8">
      {/* Welcome */}
      <section className="space-y-2">
        <p className="text-sm font-medium text-teal-600">
          Doctor workspace
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Welcome to your dashboard
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Your clinical workspace for patient care, consultations, and
          authorized health information.
        </p>
      </section>

      {/* Workspace overview */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {workspaceLinks.map((item) => (
          <article
            key={item.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors"
          >
            <h2 className="text-lg font-semibold text-slate-900">
              {item.title}
            </h2>

            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
              {item.description}
            </p>

            <Link
              href={item.href}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
            >
              {item.action}
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>

      {/* Consultations */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Upcoming consultations
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your scheduled clinical appointments.
            </p>
          </div>

          <Link
            href="/doctor/consultations"
            className="text-sm font-medium text-teal-700 hover:text-teal-800"
          >
            View all →
          </Link>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
          <h3 className="text-sm font-semibold text-slate-800">
            No consultations to display
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Your scheduled consultations will appear here when appointment
            data becomes available.
          </p>
        </div>
      </section>

      {/* Patients */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Patient overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Patients assigned to you or shared with you through authorized
              access.
            </p>
          </div>

          <Link
            href="/doctor/patients"
            className="text-sm font-medium text-teal-700 hover:text-teal-800"
          >
            View patients →
          </Link>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
          <h3 className="text-sm font-semibold text-slate-800">
            No patient records available
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Patient information will appear here only after it has been
            assigned or shared with you through the platform's access
            permissions.
          </p>
        </div>
      </section>
    </main>
  );
}
