// === User ===

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  createdAt: string;
}

// === Call ===

export type CallStatus = "ringing" | "active" | "ended" | "missed";

export interface Call {
  id: string;
  callerId: string;
  calleeId: string;
  status: CallStatus;
  startedAt: string;
  endedAt: string | null;
}

// === Signaling ===

export type SignalingMessageType =
  | "offer"
  | "answer"
  | "ice-candidate"
  | "call-request"
  | "call-accept"
  | "call-reject"
  | "call-end";

export interface SignalingMessage {
  type: SignalingMessageType;
  from: string;
  to: string;
  payload: Record<string, unknown>;
}

// === Contact ===

export type ContactStatus = "pending" | "accepted" | "blocked";

export interface Contact {
  userId: string;
  contactId: string;
  status: ContactStatus;
}
