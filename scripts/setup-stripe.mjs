// Creates (or updates) the Snip products & prices in your Stripe account.
//
// Run it once per environment:
//   STRIPE_SECRET_KEY=sk_test_xxx npm run setup:stripe   (test mode)
//   STRIPE_SECRET_KEY=sk_live_xxx npm run setup:stripe   (live mode)
//
// It's safe to re-run: it reuses existing products and moves the lookup key
// onto the newest price. Prices in Stripe are immutable, so if you change an
// amount below it creates a NEW price and re-points the lookup key to it.
import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;
if (!key) {
  console.error("\n  ✗ STRIPE_SECRET_KEY is not set.\n");
  console.error("    Try:  STRIPE_SECRET_KEY=sk_test_xxx npm run setup:stripe\n");
  process.exit(1);
}
const stripe = new Stripe(key);
const mode = key.startsWith("sk_live") ? "LIVE" : "TEST";

// All amounts in pence (GBP). Annual = 20% off the monthly-x12, rounded to
// whole pounds to match what the pricing page shows the customer.
const PLANS = [
  {
    productKey: "snip_pro",
    name: "Snip Pro",
    description: "Snip watches your statements all year and warns you the moment a new charge appears.",
    prices: [
      { lookup_key: "snip_pro_monthly", unit_amount: 599, interval: "month" },
      { lookup_key: "snip_pro_annual", unit_amount: 5700, interval: "year" },
    ],
  },
  {
    productKey: "snip_concierge",
    name: "Snip Concierge",
    description: "Everything in Pro, plus we handle the awkward cancellations for you.",
    prices: [
      { lookup_key: "snip_concierge_monthly", unit_amount: 1299, interval: "month" },
      { lookup_key: "snip_concierge_annual", unit_amount: 12400, interval: "year" },
    ],
  },
];

async function findOrCreateProduct(plan) {
  // Look the product up by our own metadata tag so re-runs reuse it.
  const existing = await stripe.products.search({
    query: `metadata['snip_key']:'${plan.productKey}'`,
  });
  if (existing.data[0]) {
    console.log(`  • product exists: ${plan.name} (${existing.data[0].id})`);
    return existing.data[0];
  }
  const product = await stripe.products.create({
    name: plan.name,
    description: plan.description,
    metadata: { snip_key: plan.productKey },
  });
  console.log(`  + created product: ${plan.name} (${product.id})`);
  return product;
}

async function ensurePrice(product, p) {
  // Is there already a price with this lookup key?
  const found = await stripe.prices.list({
    lookup_keys: [p.lookup_key],
    active: true,
    limit: 1,
  });
  const current = found.data[0];
  if (
    current &&
    current.unit_amount === p.unit_amount &&
    current.recurring?.interval === p.interval &&
    current.currency === "gbp"
  ) {
    console.log(`    = price ok: ${p.lookup_key} (£${(p.unit_amount / 100).toFixed(2)}/${p.interval})`);
    return current;
  }
  // Create a fresh price and (re)assign the lookup key to it.
  const price = await stripe.prices.create({
    product: product.id,
    currency: "gbp",
    unit_amount: p.unit_amount,
    recurring: { interval: p.interval },
    lookup_key: p.lookup_key,
    transfer_lookup_key: true,
  });
  console.log(`    + price set: ${p.lookup_key} (£${(p.unit_amount / 100).toFixed(2)}/${p.interval}) ${price.id}`);
  return price;
}

(async () => {
  console.log(`\n  Setting up Snip plans in Stripe [${mode} mode]...\n`);
  for (const plan of PLANS) {
    const product = await findOrCreateProduct(plan);
    for (const p of plan.prices) await ensurePrice(product, p);
  }
  console.log(`\n  ✓ Done. Your ${mode}-mode plans are ready.\n`);
  if (mode === "TEST") {
    console.log("    Test card for checkout: 4242 4242 4242 4242, any future date, any CVC.\n");
  }
})().catch((err) => {
  console.error("\n  ✗ Setup failed:", err?.message || err, "\n");
  process.exit(1);
});
