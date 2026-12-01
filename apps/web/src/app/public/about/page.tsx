
import Link from "next/link";

const principles = [
  {
    title: "Health information over a lifetime",
    description:
      "Bring health records, medical documents and important events together while preserving their dates, sources and context.",
  },
  {
    title: "Care that includes family",
    description:
      "Support family health coordination through individual profiles and explicitly controlled access permissions.",
  },
  {
    title: "A dedicated clinical workspace",
    description:
      "Give healthcare professionals a structured workspace for consultations and patient information they are authorized to access.",
  },
  {
    title: "AI that supports understanding",
    description:
      "Help people understand available health information, with appropriate source references and clear limitations.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-teal-800"
          >
            + Health
          </Link>

          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition hover:text-teal-700"
          >
            Back to home →
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-widest text-teal-700">
            ABOUT HEALTH
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Healthcare deserves a more connected approach.
          </h1>

          <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
            Health is being built as a connected healthcare platform that
            brings personal health information, family care, clinical
            workflows and AI-assisted understanding into one experience.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-teal-100 bg-white p-7 shadow-sm sm:p-10">
          <p className="text-sm font-semibold text-teal-700">
            OUR VISION
          </p>

          <h2 className="mt-3 max-w-3xl text-2xl font-semibold leading-snug text-slate-900 sm:text-3xl">
            A lifelong, organised picture of health — built around people,
            their families and the professionals involved in their care.
          </h2>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
            Health information is often spread across reports, prescriptions,
            different healthcare providers and disconnected systems. Our
            goal is to make that information easier to organise, access and
            understand without losing its original context or source.
          </p>
        </div>

        <section className="mt-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-teal-700">
              WHAT WE ARE BUILDING
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-slate-950 sm:text-3xl">
              Four connected parts of one healthcare experience.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
              >
                <span className="text-sm font-semibold text-teal-700">
                  0{index + 1}
                </span>

                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {principle.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
          <p className="text-sm font-semibold tracking-widest text-teal-300">
            OUR PRINCIPLES
          </p>

          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
            Your health information deserves care and responsibility.
          </h2>

          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-white">
                Privacy and permission
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Family relationships and professional roles should not
                automatically grant access to someone's health information.
                Access must be appropriately authorized.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Accuracy and transparency
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Health information should retain its source, date and
                verification status. Extracted information should not
                automatically become verified clinical information.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                AI with appropriate boundaries
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                AI is intended to support understanding and healthcare
                workflows, not independently diagnose conditions or
                prescribe treatment.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Designed for different devices
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                The experience is being designed to work across mobile
                screens, tablets and desktop environments.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 text-center">
          <h2 className="text-2xl font-semibold text-slate-950">
            Be part of a more connected health journey.
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
            Explore the platform and its developing healthcare experience.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/auth/register"
              className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Get started →
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Explore Health
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
