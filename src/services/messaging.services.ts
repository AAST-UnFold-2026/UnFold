import { getTokenCookie } from "@/lib/cookie-token";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function authHeaders(extra?: Record<string, string>): Record<string, string> {
  const token = getTokenCookie();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Participant {
  _id: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  profileImage?: string;
  role: string;
  title?: string;
}

export interface LastMessage {
  content: string;
  sender?: Partial<Participant>;
  timestamp: string;
}

export interface Conversation {
  _id: string;
  type: 'direct' | 'group';
  name: string;
  participants: Participant[];
  admins: Partial<Participant>[];
  projectId?: string;
  lastMessage?: LastMessage;
  avatar?: string;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  _id: string;
  conversationId: string;
  sender: Participant;
  content: string;
  type: 'text' | 'file' | 'image' | 'system' | 'call_started' | 'call_ended';
  fileUrl?: string;
  readBy: string[];
  replyTo?: { content: string; sender: Partial<Participant> };
  createdAt: string;
}

export interface MessagesPaginated {
  messages: Message[];
  pagination: { page: number; limit: number; total: number; pages: number };
}

// ─── API Functions ───────────────────────────────────────────────────────────

export async function apiGetConversations(): Promise<Conversation[]> {
  const res = await fetch(getUrl("messaging/conversations"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch conversations: ${res.status}`);
  return res.json();
}

export async function apiCreateConversation(data: {
  type: 'direct' | 'group';
  name?: string;
  participantIds: string[];
  projectId?: string;
}): Promise<Conversation> {
  const res = await fetch(getUrl("messaging/conversations"), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to create conversation: ${res.status}`);
  return res.json();
}

export async function apiGetMessages(conversationId: string, page = 1): Promise<MessagesPaginated> {
  const res = await fetch(getUrl(`messaging/conversations/${conversationId}/messages?page=${page}&limit=50`), {
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to fetch messages: ${res.status}`);
  return res.json();
}

export async function apiSendMessage(conversationId: string, data: {
  content: string;
  type?: string;
  fileUrl?: string;
  replyTo?: string;
}): Promise<Message> {
  const res = await fetch(getUrl(`messaging/conversations/${conversationId}/messages`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to send message: ${res.status}`);
  return res.json();
}

export async function apiMarkAsRead(conversationId: string): Promise<void> {
  await fetch(getUrl(`messaging/conversations/${conversationId}/read`), {
    method: "POST",
    headers: authHeaders(),
  });
}

export async function apiUpdateConversation(conversationId: string, data: {
  name?: string;
  addParticipants?: string[];
  removeParticipants?: string[];
}): Promise<Conversation> {
  const res = await fetch(getUrl(`messaging/conversations/${conversationId}`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to update conversation: ${res.status}`);
  return res.json();
}
