import "server-only";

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
    throw new Error(
      `API request gagal: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as T;
}
