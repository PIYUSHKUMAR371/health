
/**
 * Health — Patient Health Records
 *
 * Shared frontend types for medical and clinical records.
 *
 * These types describe the structure of information.
 * They do not contain sample patient data.
 */

export type HealthRecordCategory =
  | "medical_history"
  | "consultation"
  | "diagnosis"
  | "medication"
  | "allergy"
  | "vital"
  | "laboratory"
  | "imaging"
  | "procedure"
  | "immunization"
  | "screening"
  | "medical_document";

export type RecordOrigin =
  | "patient_entered"
  | "clinician_entered"
  | "document_import"
  | "external_integration"
  | "system_generated";

export type RecordReviewStatus =
  | "pending_review"
  | "reviewed"
  | "verified"
  | "rejected";

export type DatePrecision =
  | "exact"
  | "month"
  | "year"
  | "estimated"
  | "unknown";

export interface HealthRecordDate {
  /**
   * ISO 8601 date or datetime when known.
   * Null when the date is unknown.
   */
  value: string | null;

  precision: DatePrecision;
}

export interface RecordProvenance {
  origin: RecordOrigin;

  /**
   * Reference to the user, clinician, document,
   * or external source that supplied the information.
   */
  sourceReference?: string;

  /**
   * Reference to the original uploaded document,
   * when the record was extracted from one.
   */
  documentReference?: string;

  /**
   * When this information was entered or imported.
   */
  recordedAt: string;

  /**
   * Whether a person or authorized professional
   * has reviewed the information.
   */
  reviewStatus: RecordReviewStatus;

  reviewedAt?: string;

  reviewerReference?: string;
}

export interface HealthRecordBase {
  id: string;

  /**
   * Reference to the patient who owns this record.
   */
  patientId: string;

  category: HealthRecordCategory;

  title: string;

  description?: string;

  /**
   * When the health event actually occurred.
   * This is distinct from the upload or entry date.
   */
  eventDate: HealthRecordDate;

  provenance: RecordProvenance;

  createdAt: string;

  updatedAt: string;
}

/**
 * A general clinical record reference.
 * Category-specific clinical data will be represented
 * through dedicated types as the relevant features are built.
 */
export interface ClinicalRecord extends HealthRecordBase {
  category: HealthRecordCategory;
}

/**
 * Input used when creating a record.
 * Server-generated fields such as ID and timestamps
 * are intentionally excluded.
 */
export type CreateHealthRecordInput = Omit<
  HealthRecordBase,
  "id" | "createdAt" | "updatedAt"
>;

/**
 * Input used when updating editable record information.
 * Ownership, provenance and review history must be
 * handled through controlled application workflows.
 */
export type UpdateHealthRecordInput = Partial<
  Pick<
    HealthRecordBase,
    "title" | "description" | "eventDate"
  >
>;
