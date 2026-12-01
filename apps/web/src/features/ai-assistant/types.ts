
export type AIMessageRole = "user" | "assistant" | "system";

export type AIMessageStatus =
  | "queued"
  | "streaming"
  | "completed"
  | "failed";

export type AIConversationStatus =
  | "idle"
  | "processing"
  | "error";

export type AIWorkspaceRole = "patient" | "doctor";

export type AIContextSource =
  | "local_document"
  | "saved_document"
  | "health_record";

export interface AIContextDocument {
  id: string;
  name: string;
  mimeType: string;
  source: AIContextSource;
  documentId?: string;
}

export interface AISourceReference {
  id: string;
  documentId: string;
  documentName: string;
  pageNumber?: number;
  fieldId?: string;
  excerpt?: string;
}

export interface AIMessage {
  id: string;
  conversationId: string;
  role: AIMessageRole;
  content: string;
  status: AIMessageStatus;
  sources: AISourceReference[];
  createdAt: string;
}

export interface AIConversation {
  id: string;
  patientId?: string;
  role: AIWorkspaceRole;
  title: string;
  status: AIConversationStatus;
  contextDocuments: AIContextDocument[];
  messages: AIMessage[];
  createdAt: string;
  updatedAt: string;
}

export type AIWorkspacePanel =
  | "document"
  | "assistant";

export type AIWorkspaceLayout =
  | "split"
  | "document"
  | "assistant";
