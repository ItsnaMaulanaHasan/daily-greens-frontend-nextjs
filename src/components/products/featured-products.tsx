import { getFeaturedProducts } from "@/lib/api/products";
import {
  mapProductToCard,
  type ProductCardData,
} from "@/lib/products/map-product-to-card";
import ProductCard from "./product-card";

export default async function FeaturedProducts() {
  let products: ProductCardData[] | null = null;
  try {
    const response = await getFeaturedProducts();
    products = response.data.map(mapProductToCard);
  } catch (error) {
    console.error("Gagal mengambil produk unggulan:", error);
  }

  if (products === null) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Menu belum dapat dimuat. Silakan coba kembali beberapa saat lagi.
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-600">
        Belum ada menu unggulan yang tersedia.
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
