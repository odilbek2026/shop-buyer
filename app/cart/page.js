"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../components/Header";
import BottomNav from "../../components/BottomNav";
import { useCart } from "../../context/CartContext";
import { placeOrder } from "../../lib/orders";
import { Minus, Plus, Trash2, ShoppingBag, Loader2 } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQty, removeFromCart, clearCart, total } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout(e) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Ismingiz va telefon raqamingizni kiriting.");
      return;
    }
    if (items.length === 0) return;

    setSubmitting(true);
    try {
      const orderItems = items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        qty: i.qty,
      }));
      await placeOrder({
        items: orderItems,
        customerName: name.trim(),
        customerPhone: phone.trim(),
        customerAddress: address.trim(),
      });
      clearCart();
      router.push("/order-success");
    } catch (err) {
      console.error(err);
      setError("Buyurtma yuborishda xatolik yuz berdi. Qaytadan urinib ko'ring.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-28">
      <Header />

      <div className="max-w-md mx-auto px-5 pt-4">
        <h1 className="font-display text-2xl text-forest font-semibold mb-4">
          Savat
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-sage/15 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="text-sage-dark" size={26} />
            </div>
            <p className="font-display text-lg text-forest font-semibold mb-1">
              Savatingiz bo'sh
            </p>
            <p className="text-sm text-forest/50 mb-5">
              Yoqtirgan tovarlaringizni qo'shing
            </p>
            <Link
              href="/catalog"
              className="inline-block bg-forest text-cream font-semibold px-6 py-3 rounded-full tap-scale"
            >
              Katalogga o'tish
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="bg-white rounded-3xl shadow-card p-3 flex gap-3"
                >
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-sage/10">
                    {item.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-forest text-sm truncate">
                      {item.name}
                    </p>
                    <p className="text-rose-dark font-bold text-sm mt-0.5">
                      {(item.price * item.qty).toLocaleString("uz-UZ")} so'm
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-cream rounded-full px-1.5 py-1">
                        <button
                          onClick={() => updateQty(item.productId, item.qty - 1)}
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center tap-scale"
                        >
                          <Minus size={12} className="text-forest" />
                        </button>
                        <span className="w-4 text-center text-xs font-semibold text-forest">
                          {item.qty}
                        </span>
                        <button
                          onClick={() =>
                            updateQty(
                              item.productId,
                              Math.min(item.stock || item.qty + 1, item.qty + 1)
                            )
                          }
                          className="w-6 h-6 rounded-full bg-white flex items-center justify-center tap-scale"
                        >
                          <Plus size={12} className="text-forest" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="p-1.5 text-rose-dark tap-scale"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl shadow-card p-5 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-forest/60">
                  Jami summa
                </span>
                <span className="font-display text-2xl font-bold text-rose-dark">
                  {total.toLocaleString("uz-UZ")} so'm
                </span>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="bg-white rounded-3xl shadow-card p-5 space-y-4">
              <p className="font-display italic text-lg text-forest">
                Buyurtma ma'lumotlari
              </p>

              <div>
                <label className="text-sm font-semibold text-forest mb-1.5 block">
                  Ismingiz
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ism Familiya"
                  className="w-full bg-cream/60 rounded-2xl px-4 py-3.5 border border-forest/10 focus:border-sage focus:outline-none placeholder:text-forest/30"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-forest mb-1.5 block">
                  Telefon raqami
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full bg-cream/60 rounded-2xl px-4 py-3.5 border border-forest/10 focus:border-sage focus:outline-none placeholder:text-forest/30"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-forest mb-1.5 block">
                  Manzil (ixtiyoriy)
                </label>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Shahar, tuman, mo'ljal"
                  className="w-full bg-cream/60 rounded-2xl px-4 py-3.5 border border-forest/10 focus:border-sage focus:outline-none placeholder:text-forest/30"
                />
              </div>

              {error && (
                <p className="text-sm text-rose-dark bg-blush/40 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-forest text-cream font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 tap-scale disabled:opacity-60"
              >
                {submitting && <Loader2 className="animate-spin" size={18} />}
                Buyurtma berish
              </button>
            </form>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
