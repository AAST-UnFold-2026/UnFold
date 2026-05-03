import { getTokenCookie } from "@/lib/cookie-token";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function getUrl(path: string) {
    return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function authHeaders(isFormData: boolean = false): Record<string, string> {
    const token = getTokenCookie();
    return {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
}

// ── Posts ──────────────────────────────────────────────────

export interface PostData {
    text: string;
    mediaLabel?: string;
    files?: File[];
}

export async function apiCreatePost(data: PostData | FormData) {
    const isFormData = data instanceof FormData;
    const res = await fetch(getUrl("posts"), {
        method: "POST",
        headers: authHeaders(isFormData),
        body: isFormData ? data : JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Failed to create post: ${res.status}`);
    }
    return res.json();
}

export async function apiGetPosts(filters?: { companyId?: string }) {
    const params = new URLSearchParams();
    if (filters?.companyId) params.append("companyId", filters.companyId);
    const res = await fetch(`${getUrl("posts")}?${params.toString()}`, { headers: authHeaders() });
    if (!res.ok) throw new Error(`Failed to fetch posts: ${res.status}`);
    return res.json();
}

export async function apiDeletePost(id: string) {
    const res = await fetch(getUrl(`posts/${id}`), { method: "DELETE", headers: authHeaders() });
    if (!res.ok) throw new Error(`Failed to delete post: ${res.status}`);
    return res.json();
}

// ── Events ─────────────────────────────────────────────────

export interface EventData {
    title: string;
    date: string;
    time?: string;
    location?: string;
    isLive?: boolean;
}

export async function apiCreateEvent(data: EventData) {
    const res = await fetch(getUrl("events"), {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Failed to create event: ${res.status}`);
    }
    return res.json();
}

export async function apiGetEvents(filters?: { companyId?: string }) {
    const params = new URLSearchParams();
    if (filters?.companyId) params.append("companyId", filters.companyId);
    const res = await fetch(`${getUrl("events")}?${params.toString()}`, { headers: authHeaders() });
    if (!res.ok) throw new Error(`Failed to fetch events: ${res.status}`);
    return res.json();
}

export async function apiDeleteEvent(id: string) {
    const res = await fetch(getUrl(`events/${id}`), { method: "DELETE", headers: authHeaders() });
    if (!res.ok) throw new Error(`Failed to delete event: ${res.status}`);
    return res.json();
}

// ── Newsletters ────────────────────────────────────────────

export interface NewsletterData {
    title: string;
    description?: string;
    frequency?: string;
}

export async function apiCreateNewsletter(data: NewsletterData) {
    const res = await fetch(getUrl("newsletters"), {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Failed to create newsletter: ${res.status}`);
    }
    return res.json();
}

export async function apiGetNewsletters(filters?: { companyId?: string }) {
    const params = new URLSearchParams();
    if (filters?.companyId) params.append("companyId", filters.companyId);
    const res = await fetch(`${getUrl("newsletters")}?${params.toString()}`, { headers: authHeaders() });
    if (!res.ok) throw new Error(`Failed to fetch newsletters: ${res.status}`);
    return res.json();
}

export async function apiDeleteNewsletter(id: string) {
    const res = await fetch(getUrl(`newsletters/${id}`), { method: "DELETE", headers: authHeaders() });
    if (!res.ok) throw new Error(`Failed to delete newsletter: ${res.status}`);
    return res.json();
}
