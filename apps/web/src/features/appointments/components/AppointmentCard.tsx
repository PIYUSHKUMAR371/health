
import type { Appointment } from "../types";

interface AppointmentCardProps {
  appointment: Appointment;
  onCancel?: (appointmentId: string) => void;
  onViewDetails?: (appointmentId: string) => void;
}

const statusStyles: Record<Appointment["status"], string> = {
  scheduled: "bg-blue-50 text-blue-700",
  confirmed: "bg-teal-50 text-teal-700",
  completed: "bg-slate-100 text-slate-700",
  cancelled: "bg-red-50 text-red-700",
  rescheduled: "bg-amber-50 text-amber-700",
};

const statusLabels: Record<Appointment["status"], string> = {
  scheduled: "Scheduled",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  rescheduled: "Rescheduled",
};

const appointmentTypeLabels: Record<
  Appointment["appointmentType"],
  string
> = {
  in_person: "In-person consultation",
  video: "Video consultation",
  phone: "Phone consultation",
};

export default function AppointmentCard({
  appointment,
  onCancel,
  onViewDetails,
}: AppointmentCardProps) {
  const appointmentDate = new Date(appointment.scheduledAt);

  const validDate = !Number.isNaN(appointmentDate.getTime());

  const formattedDate = validDate
    ? new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(appointmentDate)
    : "Date unavailable";

  const formattedTime = validDate
    ? new Intl.DateTimeFormat("en-IN", {
        hour: "numeric",
        minute: "2-digit",
      }).format(appointmentDate)
    : "Time unavailable";

  const canCancel =
    appointment.status === "scheduled" ||
    appointment.status === "confirmed";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-teal-200 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <p className="text-sm font-medium text-teal-700">
            {appointmentTypeLabels[appointment.appointmentType]}
          </p>

          <h3 className="mt-2 text-lg font-semibold text-slate-900">
            {appointment.doctorName}
          </h3>

          {appointment.specialty && (
            <p className="mt-1 text-sm text-slate-500">
              {appointment.specialty}
            </p>
          )}
        </div>

        <span
          className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[appointment.status]}`}
        >
          {statusLabels[appointment.status]}
        </span>
      </div>

      <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium text-slate-400">
            DATE
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {formattedDate}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-400">
            TIME
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {formattedTime}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-400">
            DURATION
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {appointment.durationMinutes} minutes
          </p>
        </div>

        {appointment.location && (
          <div>
            <p className="text-xs font-medium text-slate-400">
              LOCATION
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {appointment.location}
            </p>
          </div>
        )}
      </div>

      {appointment.reason && (
        <div className="mt-4">
          <p className="text-xs font-medium text-slate-400">
            REASON
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {appointment.reason}
          </p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
        {onViewDetails && (
          <button
            type="button"
            onClick={() => onViewDetails(appointment.id)}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            View details
          </button>
        )}

        {appointment.appointmentType === "video" &&
          appointment.meetingUrl &&
          appointment.status === "confirmed" && (
            <a
              href={appointment.meetingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              Join consultation
            </a>
          )}

        {canCancel && onCancel && (
          <button
            type="button"
            onClick={() => onCancel(appointment.id)}
            className="rounded-xl px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
          >
            Cancel appointment
          </button>
        )}
      </div>
    </article>
  );
}
