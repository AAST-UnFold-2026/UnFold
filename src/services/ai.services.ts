import { getTokenCookie } from "@/lib/cookie-token";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function authHeaders(): Record<string, string> {
  const token = getTokenCookie();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export interface AISignal {
  signal: string;
  verdict: "suspicious" | "neutral" | "human";
  detail: string;
  contribution: number;
}

export interface AIReasoning {
  label: "Low" | "Medium" | "High";
  summary: string;
  mlNote: string;
  signals: AISignal[];
  conclusion: string;
  method: string;
}

export interface AICheckResult {
  aiPercentage: number;
  label: "Low" | "Medium" | "High";
  method: "ml" | "statistical";
  reasoning: AIReasoning;
  contentMeta: {
    type?: string;
    wordCount?: number;
    fileCount?: number;
    files?: string[];
    fileName?: string;
    textLayers?: number;
    componentCount?: number;
  };
}

export async function apiCheckAIStandalone(payload: {
  url?: string;
  text?: string;
  figmaUrl?: string;
}): Promise<AICheckResult> {
  const res = await fetch(getUrl("ai/check"), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `AI check failed: ${res.status}`);
  }

  return res.json();
}
