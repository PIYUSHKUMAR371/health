

import type { Metadata } from "next";
import PatientDashboard from "@/features/dashboard/components/PatientDashboard";

export const metadata: Metadata = {
  title: "Patient Dashboard",
  description: "Your personal health overview and connected health journey.",
};

export default function PatientDashboardPage() {
  return <PatientDashboard />;
}
