import { getTokenCookie } from "@/lib/cookie-token";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function authHeaders(): Record<string, string> {
  const token = getTokenCookie();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export interface GalleryImage {
  _id: string;
  companyId: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  isFeatured: boolean;
  createdAt: string;
}

export async function apiGetGallery(companyId: string): Promise<GalleryImage[]> {
  const res = await fetch(getUrl(`gallery/company/${companyId}`));
  if (!res.ok) throw new Error("Failed to fetch gallery");
  return res.json();
}

export async function apiUploadGalleryImage(formData: FormData): Promise<GalleryImage> {
  const res = await fetch(getUrl("gallery/upload"), {
    method: "POST",
    headers: authHeaders(),
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to upload image");
  }
  return res.json();
}

export async function apiDeleteGalleryImage(id: string): Promise<void> {
  const res = await fetch(getUrl(`gallery/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Failed to delete image");
  }
}
