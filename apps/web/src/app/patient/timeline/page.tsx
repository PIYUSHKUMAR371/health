
import HealthTimeline from "@/features/health-timeline/components/HealthTimeline";

export default function PatientTimelinePage() {
  return (
    <div className="space-y-6">
      <HealthTimeline events={[]} />
    </div>
  );
}
