
"use client";

import { useMemo, useState } from "react";
import type { Appointment } from "../types";
import AppointmentCard from "./AppointmentCard";

interface AppointmentListProps {
  appointments?: Appointment[];
  onCancel?: (appointmentId: string) => void;
  onViewDetails?: (appointmentId: string) => void;
}

type AppointmentTab = "upcoming" | "past";

export default function AppointmentList({
  appointments = [],
  onCancel,
  onViewDetails,
}: AppointmentListProps) {
  const [activeTab, setActiveTab] =
    useState<AppointmentTab>("upcoming");

  const { upcomingAppointments, pastAppointments } = useMemo(() => {
    const now = Date.now();

    const upcoming = appointments
      .filter(
        (appointment) =>
          appointment.status !== "cancelled" &&
          new Date(appointment.scheduledAt).getTime() >= now
      )
      .sort(
        (a, b) =>
          new Date(a.scheduledAt).getTime() -
          new Date(b.scheduledAt).getTime()
      );

    const past = appointments
      .filter(
        (appointment) =>
          appointment.status === "cancelled" ||
          new Date(appointment.scheduledAt).getTime() < now
      )
      .sort(
        (a, b) =>
          new Date(b.scheduledAt).getTime() -
          new Date(a.scheduledAt).getTime()
      );

    return {
      upcomingAppointments: upcoming,
      pastAppointments: past,
    };
  }, [appointments]);

  const visibleAppointments =
    activeTab === "upcoming"
      ? upcomingAppointments
      : pastAppointments;

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium text-teal-700">
          APPOINTMENT MANAGEMENT
        </p>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Your appointments
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          View and manage your scheduled healthcare consultations.
        </p>
      </div>

      <div
        className="flex gap-6 border-b border-slate-200"
        role="tablist"
        aria-label="Appointment categories"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "upcoming"}
          onClick={() => setActiveTab("upcoming")}
          className={`border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
            activeTab === "upcoming"
              ? "border-teal-600 text-teal-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Upcoming ({upcomingAppointments.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "past"}
          onClick={() => setActiveTab("past")}
          className={`border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
            activeTab === "past"
              ? "border-teal-600 text-teal-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Past ({pastAppointments.length})
        </button>
      </div>

      {visibleAppointments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl text-slate-400">
            ◷
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">
            {activeTab === "upcoming"
              ? "No upcoming appointments"
              : "No past appointments"}
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            {activeTab === "upcoming"
              ? "Your scheduled consultations will appear here once an appointment has been booked."
              : "Your previous consultations will appear here when appointment history is available."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {visibleAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onCancel={onCancel}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}
    </section>
  );
}
