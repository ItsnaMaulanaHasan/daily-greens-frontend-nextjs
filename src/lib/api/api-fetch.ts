import "server-only";
import { ApiError } from "./api-error";

const apiBaseUrl = process.env.API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error("API_BASE_URL belum dikonfigurasi");
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const url = new URL(path, apiBaseUrl);
  const response = await fetch(url, init);

  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);
    throw new ApiError(
      response.status,
      getErrorMessage(body) ?? `API request gagal: ${response.status}`,
      body,
    );
  }

  return (await response.json()) as T;
}

function getErrorMessage(body: unknown): string | null {
  if (typeof body !== "object" || body === null || !("message" in body)) {
    return null;
  }

  const { message } = body;
  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message.join(", ");
  return null;
}
