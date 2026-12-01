
"use client";

import { useState, type FormEvent } from "react";
import type {
  AppointmentType,
  CreateAppointmentInput,
} from "../types";

interface AppointmentSchedulerProps {
  doctorId: string;
  doctorName?: string;
  onSubmit: (input: CreateAppointmentInput) => void;
  isSubmitting?: boolean;
}

export default function AppointmentScheduler({
  doctorId,
  doctorName,
  onSubmit,
  isSubmitting = false,
}: AppointmentSchedulerProps) {
  const [appointmentType, setAppointmentType] =
    useState<AppointmentType>("in_person");

  const [scheduledAt, setScheduledAt] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  function getMinimumDateTime() {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60 * 1000;

    return new Date(now.getTime() - offset)
      .toISOString()
      .slice(0, 16);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!doctorId) {
      setError("Please select a doctor before requesting an appointment.");
      return;
    }

    if (!scheduledAt) {
      setError("Please select your preferred appointment date and time.");
      return;
    }

    const selectedDate = new Date(scheduledAt);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate.getTime() <= Date.now()
    ) {
      setError("Please select a valid future date and time.");
      return;
    }

    onSubmit({
      doctorId,
      appointmentType,
      scheduledAt: selectedDate.toISOString(),
      reason: reason.trim() || undefined,
    });
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div>
        <p className="text-sm font-medium text-teal-700">
          CONSULTATION REQUEST
        </p>

        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          Request an appointment
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Choose your preferred consultation details. Your request
          will need confirmation before the appointment is scheduled.
        </p>
      </div>

      {doctorName && (
        <div className="mt-6 rounded-xl bg-slate-50 p-4">
          <p className="text-xs font-medium text-slate-500">
            SELECTED DOCTOR
          </p>

          <p className="mt-1 font-semibold text-slate-900">
            {doctorName}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="appointment-type"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Consultation type
          </label>

          <select
            id="appointment-type"
            value={appointmentType}
            onChange={(event) =>
              setAppointmentType(event.target.value as AppointmentType)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          >
            <option value="in_person">In-person consultation</option>
            <option value="video">Video consultation</option>
            <option value="phone">Phone consultation</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="appointment-datetime"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Preferred date and time
          </label>

          <input
            id="appointment-datetime"
            type="datetime-local"
            required
            min={getMinimumDateTime()}
            value={scheduledAt}
            onChange={(event) => setScheduledAt(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />

          <p className="mt-2 text-xs text-slate-500">
            This is your preferred time, not a confirmed available slot.
          </p>
        </div>

        <div>
          <label
            htmlFor="appointment-reason"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Reason for consultation
            <span className="ml-1 font-normal text-slate-400">
              (Optional)
            </span>
          </label>

          <textarea
            id="appointment-reason"
            rows={4}
            maxLength={1000}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Briefly describe what you would like to discuss..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />

          <p className="mt-1 text-right text-xs text-slate-400">
            {reason.length}/1000
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || !doctorId}
          className="w-full rounded-xl bg-teal-700 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {isSubmitting ? "Submitting..." : "Submit appointment request"}
        </button>

        <p className="text-xs leading-5 text-slate-500">
          Submitting a request does not guarantee an appointment.
          Confirmation depends on the doctor's availability and the
          scheduling service.
        </p>
      </form>
    </section>
  );
}
