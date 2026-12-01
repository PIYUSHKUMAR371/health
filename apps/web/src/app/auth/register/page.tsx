
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please complete all required fields.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the terms and privacy policy to continue.");
      return;
    }

    setError(
      "Account registration is not connected yet. Your information has not been submitted."
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f8f7] px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#e6ece9] bg-white shadow-sm lg:grid-cols-2">
        <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
          <Link href="/" className="mb-8 inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#087e75] text-xl font-bold text-white">
              +
            </span>
            <span className="text-2xl font-bold text-[#203632]">
              Health
            </span>
          </Link>

          <div>
            <p className="text-sm font-semibold text-[#087e75]">
              Get started
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#203632] sm:text-4xl">
              Create your account
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#71817b]">
              Start organizing your health information in one connected place.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <Input
              label="Full name"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
            />

            <Input
              label="Email address"
              name="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <div>
              <Input
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <p className="mt-2 text-xs text-[#82918a]">
                Use at least 8 characters.
              </p>
            </div>

            <Input
              label="Confirm password"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password again"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />

            <label className="flex items-start gap-3 text-xs leading-relaxed text-[#71817b]">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(event) => setShowPassword(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#087e75]"
              />
              Show password
            </label>

            <label className="flex items-start gap-3 text-sm leading-relaxed text-[#71817b]">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#087e75]"
              />
              <span>
                I agree to the applicable terms of service and privacy policy.
                I understand that my health information will be handled
                according to the platform's privacy and consent controls.
              </span>
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-[#f2cbd0] bg-[#fff5f6] p-3 text-xs leading-relaxed text-[#ad3040]"
              >
                {error}
              </p>
            )}

            <Button type="submit" fullWidth size="lg">
              Create account
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-[#71817b]">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-[#087e75] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#eaf5f0] p-10 lg:flex">
          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-[#cfe5da] bg-white/70 px-4 py-2 text-xs font-semibold text-[#087e75]">
              Welcome to Health
            </span>

            <h2 className="mt-8 max-w-sm text-4xl font-bold leading-tight text-[#203632]">
              Your health journey deserves a connected home.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#60776d]">
              Keep your health information organized, build a personal
              health history and manage family care with appropriate
              access controls.
            </p>
          </div>

          <div className="relative z-10 rounded-2xl border border-white/80 bg-white/70 p-6 backdrop-blur">
            <p className="text-sm font-semibold text-[#31594d]">
              Built around your health information.
            </p>
            <p className="mt-2 text-xs leading-6 text-[#71817b]">
              You remain in control of your information and how it is shared.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full border-[45px] border-[#d2e9dd]"
          />
        </aside>
      </div>
    </main>
  );
}
