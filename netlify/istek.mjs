// Yalnızca aynı kaynaktan gelen, boyutu sınırlı JSON isteklerini kabul et.
export function guard(req) {
  if (req.method !== "POST")
    return new Response(null, { status: 405, headers: { Allow: "POST" } });
  const origin = req.headers.get("origin");
  if (
    (origin &&
      origin !== new URL(req.url).origin &&
      origin !== process.env.PUBLIC_SITE_URL) ||
    ["cross-site", "same-site"].includes(req.headers.get("sec-fetch-site"))
  )
    return new Response(null, { status: 403 });
  if (
    !/^application\/json(?:\s*;|$)/i.test(req.headers.get("content-type") || "")
  )
    return new Response(null, { status: 415 });
  if (Number(req.headers.get("content-length")) > 16384)
    return new Response(null, { status: 413 });
}
export async function readBody(req) {
  const input = await req.arrayBuffer().catch(() => null);
  if (!input || input.byteLength > 16384) return null;
  try {
    return JSON.parse(new TextDecoder().decode(input));
  } catch {
    return null;
  }
}
