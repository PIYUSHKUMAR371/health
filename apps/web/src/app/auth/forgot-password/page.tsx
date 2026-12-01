
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setMessage(
      "Password recovery is not connected yet. No email has been sent."
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f8f7] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#e6ece9] bg-white p-6 shadow-sm sm:p-9">
        <Link href="/" className="inline-flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#087e75] text-xl font-bold text-white">
            +
          </span>
          <span className="text-2xl font-bold text-[#203632]">
            Health
          </span>
        </Link>

        <div className="mt-10">
          <div
            aria-hidden="true"
            className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf5f0] text-xl text-[#087e75]"
          >
            ↗
          </div>

          <p className="mt-6 text-sm font-semibold text-[#087e75]">
            Account recovery
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#203632]">
            Forgot your password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#71817b]">
            Enter the email address associated with your account.
            Once recovery is connected, you'll be able to receive
            instructions to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            label="Email address"
            type="email"
            name="email"
            placeholder="Enter your registered email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-[#f2cbd0] bg-[#fff5f6] p-3 text-xs text-[#ad3040]"
            >
              {error}
            </p>
          )}

          {message && (
            <p
              role="status"
              className="rounded-xl border border-[#cfe5da] bg-[#f1f8f4] p-3 text-xs leading-relaxed text-[#31594d]"
            >
              {message}
            </p>
          )}

          <Button type="submit" fullWidth size="lg">
            Request password reset
          </Button>
        </form>

        <div className="mt-7 border-t border-[#edf1ef] pt-6 text-center">
          <Link
            href="/auth/login"
            className="text-sm font-semibold text-[#087e75] hover:underline"
          >
            ← Back to sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
