import { getStripe, LOOKUP_KEYS } from "@/lib/stripe";

export const runtime = "nodejs";

// Works out the site's base URL (for success/cancel redirects) from the request.
function baseUrl(req) {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const origin = req.headers.get("origin");
  if (origin) return origin;
  const host = req.headers.get("host");
  const proto = host && host.startsWith("localhost") ? "http" : "https";
  return `${proto}://${host}`;
}

export async function POST(req) {
  try {
    const { tier, billing } = await req.json();
    const tierKeys = LOOKUP_KEYS[tier];
    if (!tierKeys) {
      return Response.json({ error: "Unknown plan." }, { status: 400 });
    }
    const lookupKey = billing === "annual" ? tierKeys.annual : tierKeys.monthly;

    const stripe = getStripe();

    // Find the price by its lookup key (created by scripts/setup-stripe.mjs).
    const prices = await stripe.prices.list({
      lookup_keys: [lookupKey],
      active: true,
      limit: 1,
    });
    const price = prices.data[0];
    if (!price) {
      return Response.json(
        {
          error:
            "Plans aren't set up in Stripe yet. Run `npm run setup:stripe` with your Stripe key first.",
        },
        { status: 500 }
      );
    }

    const root = baseUrl(req);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: price.id, quantity: 1 }],
      subscription_data: { trial_period_days: 7 },
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      // Let Stripe collect the email and create/reuse a customer.
      customer_creation: "always",
      success_url: `${root}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${root}/?checkout=cancelled`,
      metadata: { tier, billing },
    });

    return Response.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] error:", err?.message || err);
    return Response.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 }
    );
  }
}
