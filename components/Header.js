"use client";

import { useEffect, useState } from "react";
import { Leaf, Send, Instagram } from "lucide-react";
import { subscribeToSettings } from "../lib/settings";

export default function Header({ transparent }) {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    const unsub = subscribeToSettings((data) => setSettings(data));
    return () => unsub();
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 ${
        transparent ? "bg-transparent" : "bg-cream/90 backdrop-blur-lg border-b border-forest/10"
      }`}
    >
      <div className="max-w-md mx-auto px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-forest flex items-center justify-center">
            <Leaf className="text-cream" size={17} />
          </div>
          <div className="leading-tight">
            <p className="font-display italic text-forest font-semibold text-[15px]">
              Eco Beauty
            </p>
            <p className="text-[10px] text-rose-dark font-semibold -mt-0.5">
              by O'g'iloy
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {settings.telegram && (
            <a
              href={`https://t.me/${settings.telegram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-sage/15 flex items-center justify-center text-forest tap-scale"
              aria-label="Telegram"
            >
              <Send size={16} />
            </a>
          )}
          {settings.instagram && (
            <a
              href={`https://instagram.com/${settings.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-blush/50 flex items-center justify-center text-rose-dark tap-scale"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
