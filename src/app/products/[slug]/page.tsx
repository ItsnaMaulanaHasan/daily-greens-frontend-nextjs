import { getProductBySlug } from "@/lib/api/products";
import { formatRupiah } from "@/lib/format/currency";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
  params,
}: Readonly<PageProps<"/products/[slug]">>) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const mainImage = product.images[0] ?? null;

  return (
    <main className="flex-1 bg-white px-6 py-12">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          href="/#menu"
          className="text-sm font-medium text-emerald-700 hover:underline">
          ← Kembali ke menu
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-emerald-100">
            {mainImage ? (
              <Image
                src={mainImage.imageUrl}
                alt={mainImage.altText ?? product.name}
                fill
                priority
                sizes="(min-width: 768px) 5-vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm font-medium text-emerald-700">
                Gambar belum tersedia
              </div>
            )}
          </div>

          <div>
            <p className="text-sm font-medium text-emerald-700">
              {product.category.name}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {product.name}
            </h1>

            {product.description && (
              <p className="mt-4 leading-7 text-slate-600">
                {product.description}
              </p>
            )}

            {product.preparationTimeMinutes !== null && (
              <p className="mt-4 text-sm text-slate-500">
                Waktu penyajian sekitar {product.preparationTimeMinutes} menit
              </p>
            )}

            <h2 className="mt-8 text-lg font-semibold text-slate-900">
              Pilihan varian
            </h2>
            <ul className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200">
              {product.variants.map((variant) => {
                const isSoldOut = variant.trackStock && variant.stock <= 0;

                return (
                  <li
                    key={variant.id}
                    className="flex items-center justify-between px-4 py-3">
                    <span className="text-slate-800">{variant.name}</span>
                    <span
                      className={
                        isSoldOut
                          ? "text-slate-400"
                          : "font-semibold text-slate-900"
                      }>
                      {isSoldOut
                        ? "Stok habis"
                        : formatRupiah(Number(variant.price))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
