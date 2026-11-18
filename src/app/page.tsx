import ProductCard from "@/components/products/product-card";
import { getFeaturedProducts } from "@/lib/api/products";
import {
  mapProductToCard,
  type ProductCardData,
} from "@/lib/products/map-product-to-card";

export default async function Home() {
  let featuredProductCards: ProductCardData[] | null = null;

  try {
    const response = await getFeaturedProducts();
    featuredProductCards = response.data.map(mapProductToCard);
  } catch (error) {
    console.error("Gagal mengambil produk unggulan:", error);
  }

  let featuredProductCardsContent;

  if (featuredProductCards === null) {
    featuredProductCardsContent = (
      <div
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Menu belum dapat dimuat. Silakan coba kembali beberapa saat lagi.
      </div>
    );
  } else if (featuredProductCards.length === 0) {
    featuredProductCardsContent = (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-600">
        Belum ada menu unggulan yang tersedia.
      </div>
    );
  } else {
    featuredProductCardsContent = (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProductCards.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }

  return (
    <main className="flex-1 bg-emerald-50">
      <section className="flex min-h-[calc(100vh-4rem)] items-center px-6 py-16">
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Fresh food, better mood
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Makanan sehat untuk hari yang lebih baik
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Temukan pilihan makanan dan minuman segar yang dibuat untuk menemani
            aktivitasmu setiap hari.
          </p>
        </div>
      </section>

      <section
        id="menu"
        aria-labelledby="menu-heading"
        className="bg-white px-6 py-20">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
              Pilihan favorit
            </p>

            <h2
              id="menu-heading"
              className="mt-3 text-3xl font-bold text-slate-900">
              Menu pilihan Daily Greens
            </h2>
          </div>

          {featuredProductCardsContent}
        </div>
      </section>
    </main>
  );
}
