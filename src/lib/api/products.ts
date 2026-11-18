import { apiFetch } from "@/lib/api/api-fetch";
import type { ProductListResponse } from "@/types/product";

export function getFeaturedProducts(): Promise<ProductListResponse> {
  return apiFetch<ProductListResponse>("/products?isFeatured=true&limit=6");
}
