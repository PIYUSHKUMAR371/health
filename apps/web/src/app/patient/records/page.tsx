
import type { Metadata } from "next";
import HealthRecordList from "@/features/health-records/components/HealthRecordList";

export const metadata: Metadata = {
  title: "Health Records",
  description: "View and organise your personal health records.",
};

export default function PatientRecordsPage() {
  return <HealthRecordList />;
}
