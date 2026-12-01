
export type FamilyRelationship =
  | "self"
  | "spouse"
  | "parent"
  | "child"
  | "sibling"
  | "grandparent"
  | "grandchild"
  | "other";

export type FamilyMemberStatus =
  | "active"
  | "pending"
  | "inactive";

export type FamilyAccessRole =
  | "owner"
  | "guardian"
  | "caregiver"
  | "coordinator"
  | "emergency_contact";

export type FamilyAccessStatus =
  | "pending"
  | "active"
  | "revoked"
  | "expired";

export type FamilyPermission =
  | "view_profile"
  | "view_medical_records"
  | "view_medications"
  | "view_appointments"
  | "manage_appointments"
  | "upload_documents"
  | "manage_care";

export interface FamilyMember {
  id: string;
  userId?: string;
  displayName: string;
  relationship: FamilyRelationship;
  dateOfBirth?: string;
  profileImageUrl?: string;
  status: FamilyMemberStatus;
  createdAt: string;
  updatedAt: string;
}

export interface FamilyAccessGrant {
  id: string;
  familyMemberId: string;
  grantedToUserId: string;
  role: FamilyAccessRole;
  permissions: FamilyPermission[];
  status: FamilyAccessStatus;
  grantedAt?: string;
  expiresAt?: string;
  revokedAt?: string;
}
