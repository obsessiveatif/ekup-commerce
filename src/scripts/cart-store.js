import { products } from "./products.js";
import { commerce } from "../config/store.config.js";
export const CART_STORAGE_KEY = "ekup-bag-v2";
export function normalize(raw) {
  const lines = new Map();
  if (Array.isArray(raw))
    for (const line of raw) {
      const p = products.find((x) => x.id === line?.id);
      if (p && Number.isInteger(line.quantity) && line.quantity > 0)
        lines.set(
          p.id,
          Math.min(
            commerce.maxQuantity,
            (lines.get(p.id) || 0) + line.quantity,
          ),
        );
    }
  return [...lines].map(([id, quantity]) => ({
    id,
    quantity,
    product: products.find((p) => p.id === id),
  }));
}
export function saveLines(lines) {
  try {
    const items = lines.map(({ id, quantity }) => ({ id, quantity }));
    if (!items.length) {
      localStorage.removeItem(CART_STORAGE_KEY);
      return;
    }
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ items, until: Date.now() + 7 * 86400000 }),
    );
  } catch {}
}
export function readStoredLines() {
  try {
    const raw = localStorage.getItem("ekup-demo-cart-v1");
    if (raw !== null) {
      localStorage.removeItem("ekup-demo-cart-v1");
      if (!localStorage.getItem(CART_STORAGE_KEY))
        saveLines(normalize(JSON.parse(raw)));
    }
    const data = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    if (data && Number.isFinite(data.until) && data.until > Date.now())
      return normalize(data.items);
    if (data) localStorage.removeItem(CART_STORAGE_KEY);
  } catch {}
  return [];
}
