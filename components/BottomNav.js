"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const tabs = [
  { href: "/", label: "Bosh sahifa", icon: Home },
  { href: "/catalog", label: "Katalog", icon: LayoutGrid },
  { href: "/cart", label: "Savat", icon: ShoppingBag },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-t border-forest/10 safe-bottom">
      <div className="max-w-md mx-auto flex items-stretch justify-between px-2">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center gap-1 py-2.5 tap-scale relative"
            >
              <div
                className={`relative p-1.5 rounded-full transition-colors ${
                  active ? "bg-forest text-cream" : "text-forest/50"
                }`}
              >
                <Icon size={20} strokeWidth={2.2} />
                {href === "/cart" && count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-dark text-cream text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  active ? "text-forest" : "text-forest/40"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
