
import Link from "next/link";

interface DashboardOverviewProps {
  role: "patient" | "doctor" | "family";
}

const dashboardContent = {
  patient: {
    label: "PATIENT WORKSPACE",
    title: "Your health, all in one place.",
    description:
      "Access your health records, timeline and healthcare services.",
    href: "/patient/dashboard",
    linkLabel: "Open patient dashboard",
  },
  doctor: {
    label: "DOCTOR WORKSPACE",
    title: "Your clinical workspace.",
    description:
      "Access your consultations and authorized patient information.",
    href: "/doctor/dashboard",
    linkLabel: "Open doctor dashboard",
  },
  family: {
    label: "FAMILY WORKSPACE",
    title: "Your family's health, connected.",
    description:
      "Manage family profiles and access permissions in one place.",
    href: "/family/dashboard",
    linkLabel: "Open family dashboard",
  },
};

export default function DashboardOverview({
  role,
}: DashboardOverviewProps) {
  const content = dashboardContent[role];

  return (
    <section className="mx-auto w-full max-w-[1500px] space-y-6">
      <div>
        <p className="text-sm font-medium tracking-wide text-teal-700">
          {content.label}
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {content.title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          {content.description}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm leading-6 text-slate-600">
          Choose your workspace to continue. Information will appear
          according to your account permissions and available records.
        </p>

        <Link
          href={content.href}
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          {content.linkLabel} →
        </Link>
      </div>
    </section>
  );
}
