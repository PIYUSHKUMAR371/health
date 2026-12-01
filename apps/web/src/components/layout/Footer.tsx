
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#e6ece9] bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#087e75] text-xl font-bold text-white">
              +
            </span>
            <span className="text-2xl font-bold tracking-tight text-[#203632]">
              Health
            </span>
          </Link>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#71817b]">
            A connected healthcare platform designed to help individuals
            and families organize their health information and navigate
            their healthcare journey.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#203632]">
            Platform
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[#71817b]">
            <li>
              <Link href="/public/about" className="hover:text-[#087e75]">
                About Health
              </Link>
            </li>
            <li>
              <Link href="/auth/login" className="hover:text-[#087e75]">
                Sign in
              </Link>
            </li>
            <li>
              <Link href="/auth/register" className="hover:text-[#087e75]">
                Create account
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#203632]">
            Support
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[#71817b]">
            <li>
              <Link href="/public/contact" className="hover:text-[#087e75]">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#edf1ef]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-xs text-[#82918a] sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} Health. All rights reserved.
          </p>

          <p className="max-w-xl leading-relaxed sm:text-right">
            Health provides tools for organizing health information and
            supporting informed healthcare decisions. It is not a
            substitute for professional medical advice, diagnosis or
            treatment.
          </p>
        </div>
      </div>
    </footer>
  );
}
