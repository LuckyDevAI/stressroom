import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";
import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";
import { safeAppOrigin } from "../_shared/return-url.ts";

// The only thing this app sells: one annual subscription per account.
const BodySchema = z.object({
  priceId: z.literal("stressroom_annual_eur"),
  environment: z.enum(["sandbox", "live"]),
  returnUrl: z.string().max(500).optional(),
});

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

// The Stripe customer is always the signed-in user's own: found by the account
// id we stored on it, or created new. Never adopted by email or by a request value.
async function resolveOrCreateCustomer(
  stripe: ReturnType<typeof createStripeClient>,
  user: { id: string; email?: string },
): Promise<string> {
  if (!/^[a-f0-9-]{36}$/i.test(user.id)) throw new Error("Invalid user");
  const found = await stripe.customers.search({
    query: `metadata['userId']:'${user.id}'`,
    limit: 1,
  });
  if (found.data.length) return found.data[0].id;
  const created = await stripe.customers.create({
    ...(user.email && { email: user.email }),
    metadata: { userId: user.id },
  });
  return created.id;
}

async function createCheckoutSession(options: {
  priceId: string;
  user: { id: string; email?: string };
  returnOrigin: string;
  environment: StripeEnv;
}) {
  const stripe = createStripeClient(options.environment);

  const prices = await stripe.prices.list({ lookup_keys: [options.priceId] });
  if (!prices.data.length) throw new Error("Price not found");
  const stripePrice = prices.data[0];
  const isRecurring = stripePrice.type === "recurring";

  const customerId = await resolveOrCreateCustomer(stripe, options.user);

  let productDescription: string | undefined;
  if (!isRecurring) {
    const productId = typeof stripePrice.product === "string"
      ? stripePrice.product
      : (stripePrice.product as { id: string }).id;
    const product = await stripe.products.retrieve(productId);
    productDescription = (product as { name: string }).name;
  }

  const session = await stripe.checkout.sessions.create({
    line_items: [{ price: stripePrice.id, quantity: 1 }],
    mode: isRecurring ? "subscription" : "payment",
    ui_mode: "embedded_page",
    return_url: `${options.returnOrigin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`,
    managed_payments: { enabled: true },
    customer: customerId,
    ...(!isRecurring && { payment_intent_data: { description: productDescription } }),
    metadata: { userId: options.user.id, managed_payments: "true" },
    ...(isRecurring && { subscription_data: { metadata: { userId: options.user.id } } }),
  } as any);

  return session.client_secret;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const { data: u } = await sb.auth.getUser();
    if (!u?.user) return json({ error: "Unauthorized" }, 401);

    const parsed = BodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return json({ error: "Invalid request", fields: parsed.error.flatten().fieldErrors }, 400);
    }

    const clientSecret = await createCheckoutSession({
      priceId: parsed.data.priceId,
      user: { id: u.user.id, email: u.user.email ?? undefined },
      returnOrigin: safeAppOrigin(parsed.data.returnUrl),
      environment: parsed.data.environment,
    });
    return json({ clientSecret }, 200);
  } catch (e) {
    console.error("create-checkout error:", e);
    return json({ error: "Checkout unavailable" }, 400);
  }
});
