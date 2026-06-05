# Snip — your website, explained simply

You don't need to understand the code. This guide walks you through the few
things only **you** can do (because they need your own accounts and secret
keys), in plain English.

There are 3 short stages:

1. **Run it on your own computer** (optional, but nice to see it working)
2. **Turn on payments** (Stripe)
3. **Put it on the internet** (Vercel) — get your live link

---

## A few words first

- A **terminal** is just a text box where you type commands. On a Mac, open the
  app called **Terminal**. On Windows, open **PowerShell**.
- A **folder** (or "directory") is exactly like a folder on your desktop.
- Lines starting with `$` below are commands to type. Don't type the `$` itself.
- **Never share or commit your secret keys.** They're like passwords.

---

## Stage 1 — Run it on your own computer (optional)

1. Install **Node.js** (the engine that runs the site): go to
   <https://nodejs.org>, download the "LTS" version, install it.
2. Open a terminal **in this project folder**.
3. Install the building blocks (only needed once):

   ```
   $ npm install
   ```

4. Start it:

   ```
   $ npm run dev
   ```

5. Open <http://localhost:3000> in your browser. That's your site, running
   privately on your machine. Press `Ctrl + C` in the terminal to stop it.

The two email boxes already work — submitted emails are saved to a file called
`data/emails.jsonl` while running locally, and printed in the terminal.

---

## Stage 2 — Turn on payments (Stripe)

Stripe is the company that handles card payments. **Test mode is 100% free** and
uses fake cards, so you can try everything before any real money is involved.

### 2a. Get your test key  🔑

1. Create a free account at <https://stripe.com> (you're a UK sole trader, so
   pick United Kingdom / GBP when asked).
2. Make sure the **"Test mode"** toggle (top-right of the Stripe dashboard) is
   **ON**.
3. Go to <https://dashboard.stripe.com/test/apikeys>.
4. Copy the **Secret key** — it starts with `sk_test_`.

### 2b. Tell the project about it

1. In this folder, copy `.env.example` to a new file named `.env.local`.
2. Open `.env.local` and paste your key:

   ```
   STRIPE_SECRET_KEY=sk_test_paste_yours_here
   ```

### 2c. Create the plans in Stripe automatically

Run this once — it builds the Pro and Concierge products with the right prices
(monthly + annual at 20% off):

```
$ npm run setup:stripe
```

You'll see it create **Snip Pro** (£5.99/mo or £57/yr) and **Snip Concierge**
(£12.99/mo or £124/yr). They'll appear in your Stripe dashboard under Products.

### 2d. Try it

With the site running (`npm run dev`), click a "Start 7-day free trial" button.
You'll land on Stripe's secure checkout. Use the test card:

- Card number: **4242 4242 4242 4242**
- Expiry: any future date · CVC: any 3 digits · Postcode: any

It will start a **7-day free trial** — no charge — then return you to a success
page. 🎉

### 2e. (Later) The webhook

A "webhook" lets Stripe notify your site about payments (trial ending, payment
failed, etc.). The code is already written at `/api/stripe/webhook`. To switch it
on once you're live:

1. Go to <https://dashboard.stripe.com/test/webhooks> → **Add endpoint**.
2. Endpoint URL: `https://YOUR-SITE.vercel.app/api/stripe/webhook`
3. Select events: `checkout.session.completed`, `customer.subscription.*`,
   `invoice.paid`, `invoice.payment_failed`.
4. Copy the **Signing secret** (starts `whsec_`) into `STRIPE_WEBHOOK_SECRET`
   (in `.env.local` locally, and in Vercel's settings for the live site).

### Going LIVE later (real money) — just a key swap  ⚠️

When you're ready to take **real** payments:

1. Switch Stripe out of Test mode and get your **live** key (`sk_live_...`).
2. Replace `STRIPE_SECRET_KEY` with the live key (and add the live webhook
   secret).
3. Run `npm run setup:stripe` once more (it builds the same plans in live mode).

That's it — no code changes. **Real cards will be charged in live mode**, so
only flip this when you're ready to trade.

---

## Stage 3 — Put it on the internet (Vercel)

Vercel hosts Next.js sites for **free** and connects straight to GitHub. Your
code is already pushed to GitHub, so:

1. Go to <https://vercel.com> and sign up with your **GitHub** account.
2. Click **Add New… → Project**.
3. Find this repository in the list and click **Import**.
4. Before clicking Deploy, open **Environment Variables** and add:
   - `STRIPE_SECRET_KEY` = your `sk_test_...` (or `sk_live_...` when ready)
   - `STRIPE_WEBHOOK_SECRET` = your `whsec_...` (after Stage 2e)
   - `NEXT_PUBLIC_SITE_URL` = your site URL (you can add this after the first
     deploy, e.g. `https://your-project.vercel.app`)
   - `EMAILS_WEBHOOK_URL` = optional (see "Collecting emails" below)
5. Click **Deploy**. After ~1 minute you'll get a live URL like
   `https://your-project.vercel.app`. **That's your live website.** 🌍

Every time you push changes to GitHub, Vercel re-deploys automatically.

---

## Collecting emails for real (optional, free, no API key)

Right now, signups are logged and (locally) saved to a file. To collect them
somewhere you can actually read — a Google Sheet — with **no API key**:

1. Create a Google Sheet.
2. Menu: **Extensions → Apps Script**. Paste this, then **Deploy → New
   deployment → Web app**, set "Who has access" to **Anyone**, and copy the URL:

   ```javascript
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     const data = JSON.parse(e.postData.contents);
     sheet.appendRow([new Date(), data.email, data.source, JSON.stringify(data.meta || "")]);
     return ContentService.createTextOutput("ok");
   }
   ```

3. Put that URL into `EMAILS_WEBHOOK_URL` (in `.env.local` and in Vercel).
   New signups now drop straight into your spreadsheet.

(Prefer a proper email tool? Mailchimp, ConvertKit, or Buttondown all give you
an API and would slot into `app/api/subscribe/route.js` the same way.)

---

## What costs money?

| Thing | Cost |
| --- | --- |
| GitHub | Free |
| Vercel hosting | Free for this |
| Stripe **test** mode | Free (fake cards) |
| Stripe **live** mode | No upfront cost; ~1.5% + 20p per real UK card payment |
| Google Sheet email capture | Free |

Nothing charges you until you deliberately switch Stripe to **live** mode.

---

## Quick reference

| Command | What it does |
| --- | --- |
| `npm install` | Install building blocks (once) |
| `npm run dev` | Run the site locally at localhost:3000 |
| `npm run build` | Make the production version |
| `npm run setup:stripe` | Create/refresh your Stripe plans |

Files worth knowing:

- `app/Snip.jsx` — the whole website (your original design, now wired up)
- `app/api/subscribe/route.js` — saves email signups
- `app/api/checkout/route.js` — starts Stripe checkout
- `app/api/stripe/webhook/route.js` — receives Stripe notifications
- `scripts/setup-stripe.mjs` — builds your products & prices
