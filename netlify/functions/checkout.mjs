import { guard, readBody } from "../istek.mjs";
const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });
export default async (request) => {
  const error = guard(request);
  if (error) return error;
  const env = process.env;
  if (
    env.PUBLIC_STORE_MODE !== "live" ||
    env.COMMERCE_ENABLED !== "true" ||
    env.PUBLIC_LAUNCH_REVIEWED !== "true" ||
    !env.SHOPIFY_CHECKOUT_HOST
  )
    return reply({ error: "Checkout unavailable" }, 503);
  const domain = process.env.SHOPIFY_STORE_DOMAIN,
    token = process.env.SHOPIFY_STOREFRONT_TOKEN;
  if (!token || !domain?.match(/^[\w-]+\.myshopify\.com$/))
    return reply({ error: "Checkout unavailable" }, 503);
  const variants = new Map(
    ["espresso", "filter-ground", "filter-whole", "turkish"].map((k) => [
      k,
      process.env["PUBLIC_VARIANT_" + k.toUpperCase().replace("-", "_")],
    ]),
  );
  const allowed = (process.env.SHOPIFY_ALLOWED_VARIANTS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const input = await readBody(request);
  const invalid = () => reply({ error: "Check products and quantities" }, 400);
  if (
    input?.currency !== "USD" ||
    !Array.isArray(input?.lines) ||
    !input.lines.length ||
    input.lines.length > 4
  )
    return invalid();
  const prices = new Map();
  const lines = [],
    seen = new Set();
  for (const item of input.lines) {
    const merchandiseId = variants.get(item?.productId);
    if (
      !merchandiseId ||
      item.variantId !== merchandiseId ||
      seen.has(merchandiseId) ||
      (allowed.length && !allowed.includes(merchandiseId)) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 20
    )
      return invalid();
    const price = Number(
      env["PUBLIC_PRICE_" + item.productId.replace("-", "_").toUpperCase()],
    );
    if (!Number.isFinite(price) || price <= 0)
      return reply({ error: "Prices unavailable" }, 503);
    prices.set(merchandiseId, price);
    lines.push({ merchandiseId, quantity: item.quantity });
    seen.add(merchandiseId);
  }
  const query =
    "mutation cartCreate($input:CartInput!){cartCreate(input:$input){cart{checkoutUrl lines(first:4){nodes{quantity merchandise{... on ProductVariant{id price{amount currencyCode}}}}}} userErrors{message} warnings{message}}}";
  try {
    const r = await fetch(
      "https://" +
        domain +
        "/api/" +
        (process.env.SHOPIFY_API_VERSION || "2026-07") +
        "/graphql.json",
      {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(9000),
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Storefront-Access-Token": token,
        },
        body: JSON.stringify({
          query,
          variables: { input: { lines, buyerIdentity: { countryCode: "US" } } },
        }),
      },
    );
    const data = await r.json(),
      result = data?.data?.cartCreate;
    const url = new URL(result.cart.checkoutUrl);
    const actual = result.cart.lines.nodes;
    const exact =
      Array.isArray(actual) &&
      actual.length === lines.length &&
      lines.every((line) =>
        actual.some((row) => {
          const variant = row.merchandise;
          return (
            variant?.id === line.merchandiseId &&
            row.quantity === line.quantity &&
            variant.price?.currencyCode === "USD" &&
            Number(variant.price.amount) === prices.get(variant.id)
          );
        }),
      );
    if (
      r.ok &&
      !data?.errors?.length &&
      !result?.warnings?.length &&
      !result?.userErrors?.length &&
      exact &&
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.host === env.SHOPIFY_CHECKOUT_HOST
    )
      return reply({ checkoutUrl: result.cart.checkoutUrl });
  } catch {}
  return reply({ error: "Checkout unavailable" }, 502);
};

export const config = {
  path: "/api/checkout",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
