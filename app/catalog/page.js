"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "../../components/Header";
import BottomNav from "../../components/BottomNav";
import ProductCard from "../../components/ProductCard";
import { subscribeToProducts } from "../../lib/products";
import { Search } from "lucide-react";

const FILTERS = [
  { value: "all", label: "Barchasi" },
  { value: "cosmetics", label: "Kosmetika" },
  { value: "vitamins", label: "Vitaminlar" },
];

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(initialCategory);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const unsub = subscribeToProducts((items) => {
      setProducts(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const filtered = products.filter((p) => {
    const matchesFilter = filter === "all" || p.category === filter;
    const matchesSearch = p.name?.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-cream pb-28">
      <Header />

      <div className="max-w-md mx-auto px-5 pt-4">
        <h1 className="font-display text-2xl text-forest font-semibold mb-4">
          Katalog
        </h1>

        <div className="relative mb-4">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-forest/30"
            size={18}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tovar qidirish..."
            className="w-full bg-white rounded-2xl pl-11 pr-4 py-3 border border-forest/10 focus:border-sage focus:outline-none placeholder:text-forest/30"
          />
        </div>

        <div className="flex gap-2 mb-5 overflow-x-auto no-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap tap-scale ${
                filter === f.value
                  ? "bg-forest text-cream"
                  : "bg-white text-forest/60 border border-forest/10"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-forest border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-display text-lg text-forest font-semibold mb-1">
              Tovar topilmadi
            </p>
            <p className="text-sm text-forest/50">Boshqa so'z bilan qidirib ko'ring</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={null}>
      <CatalogContent />
    </Suspense>
  );
}
