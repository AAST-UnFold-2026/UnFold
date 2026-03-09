"use server";

import type { Cart } from "@/interfaces/cart";
import { getToken } from "@/lib/auth";

function getApiUrl(path: string): string {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";
	return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

export async function addToCart(productId: string): Promise<{ success: boolean; numOfCartItems?: number }> {
	const token = await getToken();
	if (!token) return { success: false };

	try {
		const res = await fetch(getApiUrl("cart"), {
			method: "POST",
			headers: { token, "Content-Type": "application/json" },
			body: JSON.stringify({ productId }),
		});

		const data = await res.json();
		return data?.status === "success"
			? { success: true, numOfCartItems: data.numOfCartItems }
			: { success: false };
	} catch {
		return { success: false };
	}
}

export async function getLoggedUserCart(): Promise<Cart | null> {
	const token = await getToken();
	if (!token) return null;

	try {
		const res = await fetch(getApiUrl("cart"), {
			method: "GET",
			headers: { token },
			cache: "no-store",
		});

		const data = await res.json();
		return data?.status === "success" ? data.data : null;
	} catch {
		return null;
	}
}

export async function removeCartItem(productId: string): Promise<Cart | null> {
	const token = await getToken();
	if (!token) return null;

	try {
		const res = await fetch(getApiUrl(`cart/${productId}`), {
			method: "DELETE",
			headers: { token },
		});

		const data = await res.json();
		return data?.status === "success" ? data.data : null;
	} catch {
		return null;
	}
}

export async function clearUserCart(): Promise<boolean> {
	const token = await getToken();
	if (!token) return false;

	try {
		const res = await fetch(getApiUrl("cart"), {
			method: "DELETE",
			headers: { token },
		});

		const data = await res.json();
		return data?.message === "success";
	} catch {
		return false;
	}
}

export async function updateCartQuantity(productId: string, count: number): Promise<Cart | null> {
	const token = await getToken();
	if (!token) return null;

	try {
		const res = await fetch(getApiUrl(`cart/${productId}`), {
			method: "PUT",
			headers: {
				token,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ count }),
		});

		const data = await res.json();
		return data?.status === "success" ? data.data : null;
	} catch {
		return null;
	}
}