"use client";

import { db } from "./firebase";
import { doc, onSnapshot, setDoc } from "firebase/firestore";

const settingsDocRef = doc(db, "settings", "contacts");

export function subscribeToSettings(callback) {
  return onSnapshot(settingsDocRef, (snap) => {
    callback(snap.exists() ? snap.data() : {});
  });
}

export async function saveSettings(data) {
  return setDoc(settingsDocRef, data, { merge: true });
}
