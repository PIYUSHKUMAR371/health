
export type TimelineCategory =
  | "consultation"
  | "diagnosis"
  | "medication"
  | "allergy"
  | "laboratory"
  | "imaging"
  | "procedure"
  | "immunization"
  | "screening"
  | "other";

export type TimelineDatePrecision =
  | "exact"
  | "month"
  | "year"
  | "estimated"
  | "unknown";

export type TimelineOrigin =
  | "patient_entered"
  | "clinician_entered"
  | "document_import"
  | "external_integration";

export type TimelineReviewStatus =
  | "pending_review"
  | "reviewed"
  | "verified"
  | "rejected";

export interface HealthTimelineEvent {
  id: string;
  title: string;
  description?: string;
  category: TimelineCategory;
  eventDate: string | null;
  datePrecision: TimelineDatePrecision;
  origin: TimelineOrigin;
  reviewStatus: TimelineReviewStatus;
}
