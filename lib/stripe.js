import Stripe from "stripe";

// Lazily build the Stripe client so that `next build` never needs the key.
// At request time on the server, STRIPE_SECRET_KEY must be set.
//
// SWITCHING TEST -> LIVE is just a key swap: change STRIPE_SECRET_KEY (and the
// webhook secret) from the test values (sk_test_... / whsec_...) to the live
// ones, redeploy, and re-run `npm run setup:stripe` once against the live key.
let _stripe = null;

export function getStripe() {
  if (_stripe) return _stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  _stripe = new Stripe(key);
  return _stripe;
}

// The price "lookup keys" we attach in scripts/setup-stripe.mjs. Checkout finds
// prices by these, so the same code works in test and live with no edits.
export const LOOKUP_KEYS = {
  pro: { monthly: "snip_pro_monthly", annual: "snip_pro_annual" },
  concierge: {
    monthly: "snip_concierge_monthly",
    annual: "snip_concierge_annual",
  },
};
