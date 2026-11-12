import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";

Deno.serve(async (req) => {
  const env = (new URL(req.url).searchParams.get("env") || "sandbox") as StripeEnv;
  const stripe = createStripeClient(env);
  const prices = await stripe.prices.list({ lookup_keys: ["stressroom_annual_eur"] });
  const out = [];
  for (const p of prices.data) {
    const productId = typeof p.product === "string" ? p.product : p.product.id;
    const product = await stripe.products.retrieve(productId);
    out.push({
      priceId: p.id,
      lookupKey: p.lookup_key,
      amount: p.unit_amount,
      currency: p.currency,
      recurring: p.recurring?.interval,
      productId,
      productName: product.name,
      productMetadata: product.metadata,
    });
  }
  return new Response(JSON.stringify({ env, prices: out }), {
    headers: { "Content-Type": "application/json" },
  });
});
