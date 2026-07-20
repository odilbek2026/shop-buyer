"use client";

import Link from "next/link";

export default function ProductCard({ product }) {
  const outOfStock = Number(product.stock) <= 0;

  return (
    <Link
      href={`/product/${product.id}`}
      className="block bg-white rounded-3xl shadow-card overflow-hidden tap-scale animate-fade-up"
    >
      <div className="relative aspect-square bg-sage/10">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sage-dark text-xs">
            rasm yo'q
          </div>
        )}
        <span className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wide bg-white/90 text-forest px-2 py-1 rounded-full">
          {product.category === "vitamins" ? "Vitamin" : "Kosmetika"}
        </span>
        {outOfStock && (
          <span className="absolute inset-x-0 bottom-0 bg-forest/85 text-cream text-[10px] font-bold text-center py-1.5">
            Buyurtma asosida
          </span>
        )}
      </div>
      <div className="p-3">
        <p className="font-display font-semibold text-forest text-sm leading-snug line-clamp-2 min-h-[2.5em]">
          {product.name}
        </p>
        <p className="font-bold text-rose-dark mt-1">
          {Number(product.price).toLocaleString("uz-UZ")} so'm
        </p>
      </div>
    </Link>
  );
}
