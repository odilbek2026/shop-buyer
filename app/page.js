"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import ProductCard from "../components/ProductCard";
import { subscribeToProducts } from "../lib/products";
import { Leaf, Sparkles, ArrowRight, ShieldCheck, Truck, Heart } from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToProducts((items) => {
      setProducts(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const featured = products.slice(0, 6);

  return (
    <div className="min-h-screen bg-cream pb-28">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-forest px-5 pt-8 pb-14">
        <div className="absolute -top-10 -right-14 w-52 h-52 bg-sage/25 blob-shape animate-floaty" />
        <div className="absolute bottom-0 -left-16 w-48 h-48 bg-blush/20 blob-shape animate-floaty" />

        <div className="relative max-w-md mx-auto text-center animate-fade-up">
          <p className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-gold-light font-bold mb-3">
            <Leaf size={13} /> Tabiiy · Ishonchli · Yengil
          </p>
          <h1 className="font-display text-4xl text-cream font-semibold italic leading-tight">
            Go'zallik <br /> tabiat bilan
          </h1>
          <p className="text-cream/70 text-sm mt-3 mb-6 max-w-xs mx-auto">
            Eco Beauty by O'g'iloy — terangiz va salomatligingiz uchun tanlangan kosmetika va vitaminlar
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 bg-cream text-forest font-semibold px-6 py-3.5 rounded-full tap-scale"
          >
            Katalogni ko'rish <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Trust badges */}
      <section className="max-w-md mx-auto px-5 -mt-7 relative z-10">
        <div className="bg-white rounded-3xl shadow-soft p-4 grid grid-cols-3 gap-2 animate-fade-up">
          <div className="flex flex-col items-center gap-1.5 text-center">
            <ShieldCheck className="text-sage-dark" size={20} />
            <span className="text-[10px] font-semibold text-forest/70">
              Original tovar
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-center border-x border-forest/10">
            <Truck className="text-rose-dark" size={20} />
            <span className="text-[10px] font-semibold text-forest/70">
              Yetkazib berish
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5 text-center">
            <Heart className="text-gold" size={20} />
            <span className="text-[10px] font-semibold text-forest/70">
              G'amxo'rlik bilan
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-md mx-auto px-5 mt-8">
        <div className="leaf-divider mb-4">
          <span className="font-display italic text-forest text-lg px-1">
            Turkumlar
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/catalog?category=cosmetics"
            className="relative rounded-3xl overflow-hidden bg-blush/40 p-5 h-28 flex flex-col justify-end tap-scale"
          >
            <Sparkles className="absolute top-4 right-4 text-rose-dark/40" size={32} />
            <span className="font-display font-semibold text-forest">
              Kosmetika
            </span>
          </Link>
          <Link
            href="/catalog?category=vitamins"
            className="relative rounded-3xl overflow-hidden bg-sage/20 p-5 h-28 flex flex-col justify-end tap-scale"
          >
            <Leaf className="absolute top-4 right-4 text-sage-dark/40" size={32} />
            <span className="font-display font-semibold text-forest">
              Vitaminlar
            </span>
          </Link>
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-md mx-auto px-5 mt-8">
        <div className="flex items-center justify-between mb-4">
          <span className="font-display italic text-forest text-lg">
            Yangi tovarlar
          </span>
          <Link href="/catalog" className="text-xs font-semibold text-sage-dark">
            Barchasi →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="w-8 h-8 border-2 border-forest border-t-transparent rounded-full animate-spin" />
          </div>
        ) : featured.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-3xl">
            <p className="text-sm text-forest/50">
              Hozircha tovarlar joylanmagan. Tez orada!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <BottomNav />
    </div>
  );
}
