"use client";

import { db } from "./firebase";
import {
  collection,
  addDoc,
  doc,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

export async function placeOrder({ items, customerName, customerPhone, customerAddress }) {
  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  // Nalichidagi mavjud tovarlar sonini xavfsiz kamaytiramiz.
  await runTransaction(db, async (transaction) => {
    for (const item of items) {
      const productRef = doc(db, "products", item.productId);
      const snap = await transaction.get(productRef);
      if (snap.exists()) {
        const currentStock = Number(snap.data().stock) || 0;
        const newStock = Math.max(currentStock - item.qty, 0);
        transaction.update(productRef, { stock: newStock });
      }
    }
  });

  const order = await addDoc(collection(db, "orders"), {
    items,
    total,
    customerName,
    customerPhone,
    customerAddress: customerAddress || "",
    status: "new",
    createdAt: serverTimestamp(),
  });

  return order.id;
}
