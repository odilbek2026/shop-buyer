"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "../../../components/Header";
import BottomNav from "../../../components/BottomNav";
import { getProduct } from "../../../lib/products";
import { useCart } from "../../../context/CartContext";
import { Minus, Plus, ShoppingBag, ChevronLeft, PackageX, Check } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    getProduct(id).then((p) => {
      setProduct(p);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-forest border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-display text-xl text-forest font-semibold">
          Tovar topilmadi
        </p>
        <Link href="/catalog" className="text-sage-dark font-semibold text-sm">
          Katalogga qaytish
        </Link>
      </div>
    );
  }

  const stock = Number(product.stock) || 0;
  const outOfStock = stock <= 0;

  function handleAdd() {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="min-h-screen bg-cream pb-28">
      <Header />

      <div className="max-w-md mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-sm font-semibold text-forest/60 px-5 pt-1 pb-2 tap-scale"
        >
          <ChevronLeft size={16} /> Orqaga
        </button>

        <div className="px-5">
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-card bg-sage/10">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sage-dark text-sm">
                rasm yo'q
              </div>
            )}
            <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wide bg-white/90 text-forest px-2.5 py-1 rounded-full">
              {product.category === "vitamins" ? "Vitamin" : "Kosmetika"}
            </span>
          </div>

          <div className="mt-5 animate-fade-up">
            <h1 className="font-display text-2xl text-forest font-semibold leading-snug">
              {product.name}
            </h1>
            <p className="font-display text-2xl font-bold text-rose-dark mt-2">
              {Number(product.price).toLocaleString("uz-UZ")} so'm
            </p>

            {outOfStock ? (
              <div className="flex items-start gap-2 bg-blush/30 rounded-2xl p-3.5 mt-4">
                <PackageX className="text-rose-dark shrink-0 mt-0.5" size={18} />
                <p className="text-sm text-rose-dark font-medium">
                  {product.restockNote ||
                    "Hozircha nalichida yo'q. Buyurtma asosida olib kelib beramiz."}
                </p>
              </div>
            ) : (
              <p className="text-sm font-semibold text-sage-dark bg-sage/15 inline-block px-3 py-1.5 rounded-full mt-4">
                Nalichida: {stock} dona
              </p>
            )}

            {product.description && (
              <div className="mt-6">
                <p className="font-display italic text-forest text-lg mb-2">
                  Batafsil ma'lumot
                </p>
                <p className="text-sm text-forest/70 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky add to cart bar */}
      <div className="fixed bottom-[64px] left-0 right-0 z-40 bg-cream/95 backdrop-blur-lg border-t border-forest/10">
        <div className="max-w-md mx-auto px-5 py-3 flex items-center gap-3">
          {!outOfStock && (
            <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1.5 border border-forest/10">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full bg-cream flex items-center justify-center tap-scale"
              >
                <Minus size={14} className="text-forest" />
              </button>
              <span className="w-5 text-center font-semibold text-forest">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(stock, q + 1))}
                className="w-8 h-8 rounded-full bg-cream flex items-center justify-center tap-scale"
              >
                <Plus size={14} className="text-forest" />
              </button>
            </div>
          )}

          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className="flex-1 bg-forest text-cream font-semibold py-3.5 rounded-full flex items-center justify-center gap-2 tap-scale disabled:opacity-50"
          >
            {added ? (
              <>
                <Check size={17} /> Savatga qo'shildi
              </>
            ) : outOfStock ? (
              "Nalichida yo'q"
            ) : (
              <>
                <ShoppingBag size={17} /> Savatga qo'shish
              </>
            )}
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
