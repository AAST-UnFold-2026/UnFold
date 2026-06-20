// src/services/contact.services.ts

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api';

function getContactApiUrl(path: string) {
  const base = API_URL.replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

export async function submitContactForm(payload: ContactPayload): Promise<ContactResponse> {
  try {
    const res = await fetch(getContactApiUrl('contact'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: data.message || 'Something went wrong. Please try again.',
      };
    }

    return {
      success: true,
      message: data.message || 'Message sent successfully!',
    };
  } catch {
    return {
      success: false,
      message: 'Network error — please check your connection and try again.',
    };
  }
}
