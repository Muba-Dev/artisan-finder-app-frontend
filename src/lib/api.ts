import type { ApiResponse } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("artisan_finder_token");
}

export function setToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("artisan_finder_token", token);
  }
}

export function clearToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("artisan_finder_token");
  }
}

interface RequestOptions extends RequestInit {
  auth?: boolean;
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { auth = false, headers, ...rest } = options;

  const finalHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string>),
  };

  if (auth) {
    const token = getToken();
    if (token) {
      finalHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: finalHeaders,
    cache: "no-store",
  });

  const json: ApiResponse<T> = await res.json().catch(() => ({ success: false, error: "Invalid server response" }));

  if (!res.ok || !json.success) {
    throw new ApiError(json.error || "Something went wrong.", res.status);
  }

  return json.data as T;
}

export async function apiUpload<T>(path: string, formData: FormData): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers,
    body: formData,
    cache: "no-store",
  });

  const json: ApiResponse<T> = await res.json().catch(() => ({ success: false, error: "Invalid server response" }));
  if (!res.ok || !json.success) {
    throw new ApiError(json.error || "Something went wrong.", res.status);
  }
  return json.data as T;
}

export const api = {
  get: <T>(path: string, auth = false) => apiFetch<T>(path, { method: "GET", auth }),
  post: <T>(path: string, body: unknown, auth = false) =>
    apiFetch<T>(path, { method: "POST", body: JSON.stringify(body), auth }),
  patch: <T>(path: string, body: unknown, auth = false) =>
    apiFetch<T>(path, { method: "PATCH", body: JSON.stringify(body), auth }),
  upload: <T>(path: string, formData: FormData) => apiUpload<T>(path, formData),
};
