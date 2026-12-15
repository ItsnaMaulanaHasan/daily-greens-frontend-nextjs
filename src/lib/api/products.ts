import { ApiError } from "@/lib/api/api-error";
import { apiFetch } from "@/lib/api/api-fetch";
import type { ProductDetail, ProductListResponse } from "@/types/product";

export function getFeaturedProducts(): Promise<ProductListResponse> {
  return apiFetch<ProductListResponse>("/products?isFeatured=true&limit=6");
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductDetail | null> {
  try {
    return await apiFetch<ProductDetail>(
      `/products/${encodeURIComponent(slug)}`,
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}
