
import Link from "next/link";

export default function FamilyOverview() {
  return (
    <main className="space-y-8">
      {/* Page heading */}
      <section className="space-y-2">
        <p className="text-sm font-medium text-teal-600">
          Family workspace
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Family health overview
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Organize family health information, manage member profiles,
          and coordinate care with consent-based access.
        </p>
      </section>

      {/* Main navigation */}
      <section className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Family members
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Manage individual family profiles and their health information
            through appropriate access permissions.
          </p>

          <Link
            href="/family/members"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Manage members
            <span aria-hidden="true">→</span>
          </Link>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Caregiver access
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review how caregiving relationships and delegated access
            will be managed.
          </p>

          <Link
            href="/family/members"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Explore family access
            <span aria-hidden="true">→</span>
          </Link>
        </article>
      </section>

      {/* Family profiles */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Your family
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Family profiles associated with your account.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
          <h3 className="text-sm font-semibold text-slate-800">
            No family profiles available yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Family members will appear here once profiles have been
            created and the necessary permissions have been established.
          </p>

          <Link
            href="/family/members"
            className="mt-5 inline-flex rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Go to family members
          </Link>
        </div>
      </section>

      {/* Privacy */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Family privacy and permissions
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Family relationships do not automatically grant access to
          another person's medical records. Each profile must have
          appropriate ownership, guardian, or caregiver permissions.
          Access controls will be enforced and audited by the backend.
        </p>
      </section>
    </main>
  );
}
