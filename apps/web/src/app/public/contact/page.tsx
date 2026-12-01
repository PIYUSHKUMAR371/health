
import Link from "next/link";

const contactOptions = [
  {
    title: "General enquiries",
    description:
      "Questions about Health, its vision or the platform.",
  },
  {
    title: "Technical support",
    description:
      "Help with account access, navigation or technical issues.",
  },
  {
    title: "Privacy and data",
    description:
      "Questions about personal information, permissions and data handling.",
  },
  {
    title: "Healthcare professionals",
    description:
      "Enquiries about the clinical workspace and professional participation.",
  },
];

export default function ContactPage() {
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
            CONTACT
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Let's start a conversation.
          </h1>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Whether you have a question about the platform, need assistance
            or want to explore professional participation, we're building
            clear ways to connect with the Health team.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {contactOptions.map((option, index) => (
            <article
              key={option.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <span className="text-sm font-semibold text-teal-700">
                0{index + 1}
              </span>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {option.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {option.description}
              </p>
            </article>
          ))}
        </div>

        <section className="mt-10 rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
          <p className="text-sm font-semibold tracking-widest text-teal-300">
            GET IN TOUCH
          </p>

          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
            We're working towards making communication easier.
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            Our contact and support channels are still being set up.
            Please check back as the platform develops.
          </p>

          <div className="mt-7">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Return to Health →
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
