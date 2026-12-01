
export type DoctorVerificationStatus =
  | "not_submitted"
  | "pending"
  | "under_review"
  | "verified"
  | "rejected"
  | "needs_more_information";

export type DoctorLicenseStatus =
  | "active"
  | "suspended"
  | "inactive"
  | "unknown";

export type DoctorAvailability =
  | "available"
  | "busy"
  | "scheduled"
  | "offline";

export interface DoctorRegistration {
  registrationNumber: string;
  registeringCouncil: string;
  registrationDate?: string;
  nmrId?: string;
  licenseStatus: DoctorLicenseStatus;
}

export interface DoctorQualification {
  degree: string;
  institution: string;
  yearOfCompletion?: number;
  additionalQualification?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualification?: string;
  qualifications?: DoctorQualification[];
  experienceYears?: number;
  consultationFee?: number;
  location?: string;
  biography?: string;
  profileImageUrl?: string;

  registration: DoctorRegistration;

  verificationStatus: DoctorVerificationStatus;
  availability: DoctorAvailability;

  createdAt: string;
  updatedAt: string;
}

export interface DoctorVerificationSubmission {
  registrationNumber: string;
  registeringCouncil: string;
  registrationDate?: string;
  nmrId?: string;
  qualifications: DoctorQualification[];
}

export interface DoctorSearchFilters {
  specialty?: string;
  location?: string;
  availability?: DoctorAvailability;
  verifiedOnly?: boolean;
}
