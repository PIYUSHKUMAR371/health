
import CaregiverAccess from "./CaregiverAccess";

export default function FamilyMembers() {
  return (
    <main className="space-y-8">
      <section className="space-y-2">
        <p className="text-sm font-medium text-teal-600">
          Family workspace
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Family members
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-slate-500">
          Manage family profiles and review the access granted to
          caregivers and other authorized people.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Family profiles
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Profiles linked to your family account.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          <h3 className="font-semibold text-slate-800">
            No family profiles available
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Family profiles will appear here once they have been
            created and linked through the platform.
          </p>
        </div>
      </section>

      <CaregiverAccess grants={[]} />
    </main>
  );
}
