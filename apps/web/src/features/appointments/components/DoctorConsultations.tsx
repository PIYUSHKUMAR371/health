
import AppointmentList from "./AppointmentList";

export default function DoctorConsultations() {
  return (
    <main className="space-y-8">
      <section className="space-y-2">
        <p className="text-sm font-medium text-teal-600">
          Doctor workspace
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Consultations
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-slate-500">
          Review your consultation schedule and manage appointments
          associated with patients whose information you are authorized
          to access.
        </p>
      </section>

      <AppointmentList appointments={[]} />
    </main>
  );
}
