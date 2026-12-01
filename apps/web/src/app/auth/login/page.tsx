
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setError(
      "Authentication is not connected yet. Your details have not been submitted."
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f8f7] px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#e6ece9] bg-white shadow-sm lg:grid-cols-2">
        <section className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
          <Link href="/" className="mb-10 inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#087e75] text-xl font-bold text-white">
              +
            </span>
            <span className="text-2xl font-bold text-[#203632]">
              Health
            </span>
          </Link>

          <div>
            <p className="text-sm font-semibold text-[#087e75]">
              Welcome back
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#203632] sm:text-4xl">
              Sign in to Health
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#71817b]">
              Access your connected health information and workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <Input
              label="Email address"
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <div>
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <div className="mt-2 flex justify-between gap-3">
                <label className="flex items-center gap-2 text-xs text-[#71817b]">
                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={(event) =>
                      setShowPassword(event.target.checked)
                    }
                    className="accent-[#087e75]"
                  />
                  Show password
                </label>

                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-semibold text-[#087e75] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-[#71817b]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
                className="h-4 w-4 accent-[#087e75]"
              />
              Remember me
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-[#f2cbd0] bg-[#fff5f6] p-3 text-xs leading-relaxed text-[#ad3040]"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              disabled={loading}
            >
              Sign in
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-[#71817b]">
            Don't have an account?{" "}
            <Link
              href="/auth/register"
              className="font-semibold text-[#087e75] hover:underline"
            >
              Create an account
            </Link>
          </p>

          <p className="mt-8 text-center text-xs leading-relaxed text-[#98a49e]">
            Your health information deserves privacy and protection.
          </p>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#eaf5f0] p-10 lg:flex">
          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-[#cfe5da] bg-white/70 px-4 py-2 text-xs font-semibold text-[#087e75]">
              Your health, connected.
            </span>

            <h2 className="mt-8 max-w-sm text-4xl font-bold leading-tight text-[#203632]">
              One connected place for your health journey.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#60776d]">
              Organize health information, manage family care and
              stay connected with your healthcare journey.
            </p>
          </div>

          <div className="relative z-10 rounded-2xl border border-white/80 bg-white/70 p-6 backdrop-blur">
            <p className="text-sm font-semibold text-[#31594d]">
              Your information. Your control.
            </p>
            <p className="mt-2 text-xs leading-6 text-[#71817b]">
              Access and sharing will be governed by your permissions
              and the platform's privacy controls.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full border-[45px] border-[#d2e9dd]"
          />
          <div
            aria-hidden="true"
            className="absolute right-16 top-28 h-32 w-32 rounded-full bg-[#d8eee2]/70 blur-2xl"
          />
        </aside>
      </div>
    </main>
  );
}
