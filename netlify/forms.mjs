import { guard, readBody } from "./istek.mjs";
export function receiver(kind) {
  return async (req) => {
    const error = guard(req);
    if (error) return error;
    if (
      process.env["PUBLIC_FEATURE_" + kind] !== "true" ||
      process.env.PUBLIC_STORE_MODE !== "live"
    )
      return new Response(null, { status: 503 });
    const dest = process.env[kind + "_WEBHOOK_URL"];
    if (!dest?.startsWith("https://"))
      return new Response(null, { status: 503 });
    const body = await readBody(req);
    const field = (name, limit) =>
      typeof body?.[name] === "string" && body[name].length <= limit
        ? body[name].trim()
        : "";
    const email = field("email", 160),
      name = field("name", 80),
      message = field("message", 2000);
    if (
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
      body?.company ||
      (kind === "NEWSLETTER" && body?.consent !== "newsletter") ||
      (kind === "CONTACT" && (!name || !message))
    )
      return new Response(null, { status: 400 });
    const payload = {
      email,
      at: new Date().toISOString(),
      ...(kind === "CONTACT"
        ? { name, message, source: "ekup-website" }
        : { consent: true }),
    };
    try {
      const sent = await fetch(dest, {
        method: "POST",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (sent.ok) return new Response(null, { status: 204 });
    } catch {}
    return new Response(null, { status: 502 });
  };
}
