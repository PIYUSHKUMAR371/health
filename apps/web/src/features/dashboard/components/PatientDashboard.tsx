

import Link from "next/link";

const overviewSections = [
  {
    title: "Health records",
    description: "Medical reports, prescriptions, consultations and other health documents.",
    icon: "▤",
    href: "/patient/records",
  },
  {
    title: "Health timeline",
    description: "A chronological view of your health information and important events.",
    icon: "◷",
    href: "/patient/timeline",
  },
];

export default function PatientDashboard() {
  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-8">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium tracking-wide text-teal-700">
            PATIENT WORKSPACE
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Your health, all in one place.
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Organize your health information, understand your health journey
            and take a more active role in your long-term wellbeing.
          </p>
        </div>

        <Link
          href="/patient/records"
          className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          Explore health records →
        </Link>
      </section>

      {/* Honest workspace status */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xl text-teal-700">
            ♡
          </div>

          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Your personal health workspace
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Your health information will be organized here as you add
              records and complete your health profile. No sample patient
              information or fabricated medical history is displayed.
            </p>
          </div>
        </div>
      </section>

      {/* Health information areas */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Your health information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Access the different parts of your personal health workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {overviewSections.map((section) => (
            <Link
              key={section.title}
              href={section.href}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300 hover:shadow-md sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-2xl text-teal-700">
                {section.icon}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-slate-900">
                  {section.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {section.description}
                </p>

                <span className="mt-4 inline-block text-sm font-semibold text-teal-700">
                  Open section →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Appointments */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl text-slate-600">
            ▦
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Appointments
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your consultations and scheduled healthcare visits.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-dashed border-slate-300 px-5 py-8 text-center">
          <p className="text-sm font-medium text-slate-700">
            No appointment information to display.
          </p>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Appointments will appear here when the appointment system is
            connected and you have scheduled or imported appointment details.
          </p>
        </div>
      </section>

      {/* Health timeline */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Your health journey
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Important health events, organized chronologically.
            </p>
          </div>

          <Link
            href="/patient/timeline"
            className="text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            View timeline →
          </Link>
        </div>

        <div className="mt-5 rounded-xl border border-dashed border-slate-300 px-5 py-8 text-center">
          <p className="text-sm font-medium text-slate-700">
            Your timeline is waiting for your health information.
          </p>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Health events will appear here when they have been added or
            imported, with their dates and sources preserved.
          </p>
        </div>
      </section>

      {/* AI assistant */}
      <section className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-white shadow-sm sm:p-8">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-500/20 blur-3xl" />

        <div className="relative">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-400/30 bg-teal-400/10 text-2xl text-teal-300">
            ✧
          </div>

          <p className="text-xs font-semibold tracking-widest text-teal-300">
            HEALTH AI ASSISTANT
          </p>

          <h2 className="mt-3 max-w-lg text-2xl font-semibold leading-tight">
            Understand your health information with an assistant that works
            alongside you.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            The planned assistant will help you navigate your health records,
            understand medical documents, explore relevant health information
            and prepare for conversations with healthcare professionals.
          </p>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-medium text-slate-200">
              AI integration is not connected yet.
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-400">
              It will be connected to authorized health information with
              appropriate privacy controls and source references.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
