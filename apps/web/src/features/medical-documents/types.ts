
export type MedicalDocumentCategory =
  | "laboratory_report"
  | "prescription"
  | "consultation_note"
  | "discharge_summary"
  | "imaging_report"
  | "vaccination_record"
  | "insurance_document"
  | "other";

export type MedicalDocumentStatus =
  | "selected"
  | "upload_pending"
  | "uploaded"
  | "processing"
  | "processing_failed"
  | "ready_for_review"
  | "reviewed";

export type DocumentOrigin =
  | "patient_upload"
  | "clinician_upload"
  | "external_integration";

export type ExtractionStatus =
  | "not_started"
  | "processing"
  | "completed"
  | "failed";

export type ExtractionReviewStatus =
  | "pending_review"
  | "confirmed_by_patient"
  | "rejected"
  | "clinician_verified";

export interface MedicalDocumentSummary {
  id: string;
  patientId: string;
  fileName: string;
  category: MedicalDocumentCategory;
  mimeType: string;
  fileSize: number;
  status: MedicalDocumentStatus;
  origin: DocumentOrigin;
  uploadedAt: string | null;
}

export interface ExtractedField {
  id: string;
  label: string;
  value: string;
  sourceText?: string;
  pageNumber?: number;
}

export interface ExtractedDocument {
  documentId: string;
  documentName: string;
  status: ExtractionStatus;
  reviewStatus: ExtractionReviewStatus;
  fields: ExtractedField[];
}
