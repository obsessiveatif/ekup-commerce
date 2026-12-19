// Son 48 saatteki ödenmiş siparişlerden yalnızca ürün ve saat bilgisi çıkar.
export default async (request) => {
  if (request.method !== "GET") return json([], 405);
  if (
    process.env.PUBLIC_STORE_MODE !== "live" ||
    process.env.COMMERCE_ENABLED !== "true" ||
    process.env.PUBLIC_LAUNCH_REVIEWED !== "true" ||
    process.env.PUBLIC_FEATURE_ACTIVITY_NOTICE !== "true"
  )
    return json([]);
  try {
    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    const token = process.env.SHOPIFY_ADMIN_TOKEN;
    const version = process.env.SHOPIFY_API_VERSION || "2026-07";
    if (!domain?.match(/^[\w-]+\.myshopify\.com$/) || !token) return json([]);
    let map = {};
    try {
      map = JSON.parse(process.env.VARIANT_TO_PRODUCT || "{}");
    } catch {}
    const since = new Date(Date.now() - 48 * 3600 * 1000).toISOString();
    const query = `{ orders(first: 20, sortKey: CREATED_AT, reverse: true, query: "created_at:>='${since}' financial_status:paid") {
    nodes { createdAt cancelledAt displayFinancialStatus  lineItems(first: 1) { nodes { variant { id } } } } } }`;
    const response = await fetch(
      `https://${domain}/admin/api/${version}/graphql.json`,
      {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(8000),
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": token,
        },
        body: JSON.stringify({ query }),
      },
    );
    if (!response.ok) return json([]);
    const result = await response.json().catch(() => ({}));

    if (result.errors?.length) return json([]);
    const events = (result?.data?.orders?.nodes || [])
      .filter((o) => o.displayFinancialStatus === "PAID" && !o.cancelledAt)
      .map((o) => ({
        productId: map[o.lineItems?.nodes?.[0]?.variant?.id],
        status: "ordered",
        at: o.createdAt,
      }))
      .filter(
        (e) =>
          ["espresso", "filter-whole", "filter-ground", "turkish"].includes(
            e.productId,
          ) &&
          Date.parse(e.at) >= Date.parse(since) &&
          Date.parse(e.at) <= Date.now(),
      );
    return json(
      events.map((e) => ({
        ...e,
        at: new Date(
          Math.floor(Date.parse(e.at) / 3600000) * 3600000,
        ).toISOString(),
      })),
      200,
      "public, max-age=120",
    );
  } catch {
    return json([]);
  }
};

const json = (data, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": cache },
  });

export const config = {
  path: "/api/recent-orders",
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
