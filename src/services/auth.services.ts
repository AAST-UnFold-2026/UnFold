// src/services/auth.services.ts

import { z } from "zod";
import {
  registerSchema,
  loginSchema,
} from "@/lib/validation-schema/auth.schema";
import { setTokenCookie, getTokenCookie, removeTokenCookie } from "@/lib/cookie-token";

export type RegisterPayload = z.infer<typeof registerSchema>;
export type LoginPayload = z.infer<typeof loginSchema>;

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function getAuthApiUrl(path: string) {
  const baseUrl = API_URL ?? "";
  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

export async function signUpUser(formdata: RegisterPayload) {
  try {
    const response = await fetch(getAuthApiUrl("auth/register"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName: formdata.name.split(" ")[0],
        lastName: formdata.name.split(" ")[1] || "",
        email: formdata.email,
        password: formdata.password,
        passwordConfirm: formdata.rePassword,
        role: formdata.role,
        title: formdata.title,
        location: formdata.location,
        phone: formdata.phone,
        linkedin: formdata.linkedin,
        github: formdata.github,
        bio: formdata.bio,
        school: formdata.school,
        skills: formdata.skills,
        projects: formdata.projects
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Request failed",
      };
    }

    if (typeof window !== "undefined" && data.token) {
      await setTokenCookie(data.token);
    }

    return {
      success: true,
      message: "success",
      data: data,
    };
  } catch (error) {
    console.error("Error signing up user:", error);
    return {
      success: false,
      message: "Request failed",
    };
  }
}

export async function checkEmail(email: string) {
  try {
    const response = await fetch(getAuthApiUrl("auth/check-email"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return await response.json();
  } catch (error) {
    console.error("Error checking email:", error);
    return { exists: false };
  }
}

export async function signInUser(formdata: LoginPayload) {
  try {
    const response = await fetch(getAuthApiUrl("auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formdata.email,
        password: formdata.password,
      }),
    });

    const data = await response.json();

    if (typeof window !== "undefined" && response.ok && data.token) {
      await setTokenCookie(data.token);
    }

    return {
      status: response.status,
      message: data.message,
      data: {
        success: data.success,
        message: data.message,
        token: data.token,
        user: data.user,
      },
    };
  } catch (error) {
    console.error("Error signing in user:", error);
    return {
      status: 500,
      message: "Request failed",
      data: {
        success: false,
        message: "Request failed",
      },
    };
  }
}

// Get current user
export async function getCurrentUser() {
  try {
    if (typeof window === "undefined") {
      return {
        success: false,
        message: "Unavailable on server",
      };
    }

    const token = getTokenCookie();

    if (!token) {
      return {
        success: false,
        message: "No token found",
      };
    }

    const response = await fetch(getAuthApiUrl("auth/me"), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    return {
      status: response.status,
      success: data.success,
      user: data.user,
    };
  } catch (error) {
    console.error("Error getting current user:", error);
    return {
      success: false,
      message: "Request failed",
    };
  }
}

// Logout
export async function logoutUser() {
  const token = getStoredToken();

  try {
    if (token && API_URL) {
      await fetch(getAuthApiUrl("auth/logout"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    }
  } catch (error) {
    console.error("Error logging out user:", error);
  } finally {
    if (typeof window !== "undefined") {
      await removeTokenCookie();
    }
  }
}

// Get stored token
export function getStoredToken(): string | null {
  return getTokenCookie();
}

// Get stored user
export function getStoredUser() {
  // User data should come from NextAuth session, not localStorage.
  return null;
}

export async function forgotPassword(email: string) {
  try {
    const response = await fetch(getAuthApiUrl("auth/forgot-password"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await response.json();
    return {
      success: response.ok,
      message: data.message || "Something went wrong.",
    };
  } catch (error) {
    console.error("Forgot password error:", error);
    return { success: false, message: "Request failed. Please try again." };
  }
}

export async function resetPassword(token: string, password: string, passwordConfirm: string) {
  try {
    const response = await fetch(getAuthApiUrl(`auth/reset-password/${token}`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, passwordConfirm }),
    });
    const data = await response.json();
    return {
      success: response.ok,
      message: data.message || "Something went wrong.",
    };
  } catch (error) {
    console.error("Reset password error:", error);
    return { success: false, message: "Request failed. Please try again." };
  }
}

export async function subscribeNewsletter(email: string) {
  try {
    const response = await fetch(getAuthApiUrl("auth/subscribe-newsletter"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await response.json();
    return {
      success: response.ok,
      message: data.message || "Something went wrong.",
    };
  } catch (error) {
    console.error("Subscribe newsletter error:", error);
    return { success: false, message: "Request failed. Please try again." };
  }
}