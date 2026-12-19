// İsteğe bağlı konum bilgisi saklanmaz. Zaman aşımı veya geçersiz kayıt halinde kapalı kalır.
export const KEY = "ekup-privacy-v1";
export function choice() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (
      typeof v?.region === "boolean" &&
      Number.isFinite(v.until) &&
      v.until > Date.now()
    )
      return v.region;
    if (v) localStorage.removeItem(KEY);
  } catch {}
  return null;
}
export function regionAllowed() {
  return (
    choice() === true && globalThis.navigator?.globalPrivacyControl !== true
  );
}
export function saveChoice(region) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        region:
          region === true &&
          globalThis.navigator?.globalPrivacyControl !== true,
        until: Date.now() + 180 * 86400000,
      }),
    );
    return true;
  } catch {
    return false;
  }
}
