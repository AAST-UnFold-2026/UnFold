// src/services/auth.services.ts

import { z } from "zod";
import {
  registerSchema,
  loginSchema,
} from "@/lib/validationSchema/auth.schema";

export type RegisterPayload = z.infer<typeof registerSchema>;
export type LoginPayload = z.infer<typeof loginSchema>;

const API_URL = process.env.NEXT_PUBLIC_BASE_URL;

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
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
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
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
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

    const token = localStorage.getItem("token");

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
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
}

// Get stored token
export function getStoredToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
}

// Get stored user
export function getStoredUser() {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }
  return null;
}