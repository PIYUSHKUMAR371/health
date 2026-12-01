
export type AppointmentStatus =
  | "scheduled"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rescheduled";

export type AppointmentType =
  | "in_person"
  | "video"
  | "phone";

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  specialty?: string;
  appointmentType: AppointmentType;
  status: AppointmentStatus;
  scheduledAt: string;
  durationMinutes: number;
  reason?: string;
  location?: string;
  meetingUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAppointmentInput {
  doctorId: string;
  appointmentType: AppointmentType;
  scheduledAt: string;
  reason?: string;
}

export interface UpdateAppointmentInput {
  scheduledAt?: string;
  status?: AppointmentStatus;
  reason?: string;
}
