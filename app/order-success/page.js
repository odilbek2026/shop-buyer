"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Header from "../../components/Header";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center animate-fade-up">
        <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mb-5">
          <CheckCircle2 className="text-forest" size={38} />
        </div>
        <h1 className="font-display text-2xl text-forest font-semibold mb-2">
          Buyurtmangiz qabul qilindi!
        </h1>
        <p className="text-sm text-forest/60 max-w-xs mb-8">
          Tez orada operatorimiz siz bilan bog'lanadi. Eco Beauty by O'g'iloy'ni tanlaganingiz uchun rahmat 🌿
        </p>
        <Link
          href="/catalog"
          className="bg-forest text-cream font-semibold px-7 py-3.5 rounded-full tap-scale"
        >
          Xaridni davom ettirish
        </Link>
      </div>
    </div>
  );
}
