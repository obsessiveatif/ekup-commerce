import { regionAllowed } from "./privacy.js";
// Katalog, mesaj, bülten, bölge ve ödeme bağlantılarını bir arada tutar.
import { commerce, isDemoCheckout } from "../config/store.config.js";

const TIMEOUT_MS = 12000;

async function request(
  url,
  { method = "GET", body, timeout = TIMEOUT_MS, headers } = {},
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {
      method,
      headers: body
        ? { "Content-Type": "application/json", Accept: "application/json" }
        : { Accept: "application/json", ...headers },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
      credentials: "same-origin",
    });
    if (!response.ok) throw new Error(`Request failed with ${response.status}`);
    const type = response.headers.get("content-type") || "";
    if (type.includes("json")) return await response.json();
    if (response.status !== 204) throw new Error("Unexpected service reply");
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// Uzak katalog ayarlı değilse yerel katalog kullanılır.
export async function loadRemoteProducts() {
  if (!commerce.endpoints.products) return null;
  try {
    const list = await request(commerce.endpoints.products);
    return Array.isArray(list) ? list : null;
  } catch {
    return null;
  }
}

// Kimlik ve adet dışında sepet içeriğine güvenme. Önizlemede ödeme başlatma.
export async function startCheckout(lines) {
  if (isDemoCheckout()) return { mode: "demo" };
  const payload = {
    currency: "USD",
    lines: lines.map((line) => ({
      productId: line.id,
      variantId: commerce.variantIds[line.id] || null,
      quantity: line.quantity,
    })),
  };
  const result = await request(commerce.endpoints.checkout, {
    method: "POST",
    body: payload,
  });
  const url = result?.checkoutUrl || result?.url;
  if (typeof url !== "string" || new URL(url).protocol !== "https:")
    throw new Error("The checkout endpoint did not return a checkoutUrl.");
  return { mode: "redirect", url };
}

// İletişim formu.
export async function sendContact({ name, email, message }) {
  if (!commerce.endpoints.contact) return { sent: false, demo: true };
  await request(commerce.endpoints.contact, {
    method: "POST",
    body: { name, email, message },
  });
  return { sent: true, demo: false };
}

// Bülten kaydı.
export async function subscribe(email) {
  if (!commerce.endpoints.newsletter) return { sent: false, demo: true };
  await request(commerce.endpoints.newsletter, {
    method: "POST",
    body: { email, consent: "newsletter" },
  });
  return { sent: true, demo: false };
}

// Yalnızca gerçek, kişisel bilgi içermeyen ürün hareketlerini al.
export async function loadRecentOrders() {
  if (!commerce.endpoints.recentOrders) return [];
  try {
    const list = await request(commerce.endpoints.recentOrders);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

// İzinli yaklaşık bölge. Sonuç geçersizse yerel saat dilimine dön.
export async function loadVisitorGeo(timeoutMs = 700) {
  if (!commerce.endpoints.visitorGeo || !regionAllowed()) return null;
  try {
    const result = await request(commerce.endpoints.visitorGeo, {
      timeout: timeoutMs,
      headers: { "X-Ekup-Region": "allow" },
    });
    const coordinate = (v) =>
      typeof v === "number" || (typeof v === "string" && v.trim() !== "")
        ? Number(v)
        : NaN;
    const latitude = coordinate(result?.latitude);
    const longitude = coordinate(result?.longitude);
    if (!(Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180)) return null;
    return { latitude, longitude, country: result.country };
  } catch {
    return null;
  }
}
