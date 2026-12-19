// Ziyaretçinin IP adresini veya şehir bilgisini yanıta koyma.
export const config = {
  path: "/api/geo",
  rateLimit: { windowLimit: 40, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
export default async (request, context = {}) => {
  if (request.method !== "GET") return new Response(null, { status: 405 });
  const geo =
    request.headers.get("x-ekup-region") === "allow" &&
    request.headers.get("sec-gpc") !== "1"
      ? context.geo || {}
      : {};
  function degree(v, max) {
    if (typeof v !== "number" && !(typeof v === "string" && v.trim()))
      return null;
    return Math.abs(Number(v)) <= max ? Math.round(Number(v)) : null;
  }
  return Response.json(
    {
      latitude: degree(geo.latitude, 90),
      longitude: degree(geo.longitude, 180),
      country: /^[A-Z]{2}$/.test(geo.country?.code) ? geo.country.code : null,
    },
    {
      headers: {
        "cache-control": "private,no-store",
        vary: "X-Ekup-Region, Sec-GPC",
      },
    },
  );
};
