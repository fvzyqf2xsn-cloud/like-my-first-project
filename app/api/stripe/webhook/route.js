import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";
// Stripe needs the raw, unparsed body to verify the signature.
export const dynamic = "force-dynamic";

export async function POST(req) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[webhook] STRIPE_WEBHOOK_SECRET is not set");
    return new Response("Webhook not configured", { status: 500 });
  }

  const stripe = getStripe();
  const sig = req.headers.get("stripe-signature");
  const rawBody = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, secret);
  } catch (err) {
    console.error("[webhook] signature verification failed:", err?.message);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // React to the subscription lifecycle. Right now we just log; this is where
  // you'd grant access, send a welcome email, update a CRM, etc.
  switch (event.type) {
    case "checkout.session.completed": {
      const s = event.data.object;
      console.log("[webhook] checkout completed:", {
        email: s.customer_details?.email,
        tier: s.metadata?.tier,
        billing: s.metadata?.billing,
        subscription: s.subscription,
      });
      break;
    }
    case "customer.subscription.trial_will_end":
      console.log("[webhook] trial ending soon:", event.data.object.id);
      break;
    case "invoice.paid":
      console.log("[webhook] invoice paid:", event.data.object.id);
      break;
    case "invoice.payment_failed":
      console.log("[webhook] payment failed:", event.data.object.id);
      break;
    case "customer.subscription.deleted":
      console.log("[webhook] subscription cancelled:", event.data.object.id);
      break;
    default:
      // Unhandled event types are fine to ignore.
      break;
  }

  return Response.json({ received: true });
}
