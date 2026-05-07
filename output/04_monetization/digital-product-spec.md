# Digital Product Spec — The Prompt Stack ($27)

Ship-ready spec. Build it during Days 7–20. Launch Day 21. No scope creep.

---

## Positioning

**Title:** The Prompt Stack
**Subtitle:** 100 plug-and-play prompts that make ChatGPT and Claude actually work.
**Price:** $27 (early-access $19 for first 24 hours)
**Format:** Notion page (canonical) + downloadable PDF (mirror)
**Hero benefit:** Stop staring at an empty chat box. Open the stack, copy a prompt, paste, ship.

**Who it's for:** solo creators, freelancers, and operators who already use ChatGPT or Claude but feel like they're "not getting the most out of it."

**Who it's NOT for:** prompt engineers, ML researchers, anyone building production LLM apps.

**Anti-pitch (the contrarian framing):** "These aren't magic prompts. They're checklists for tasks you already do. The magic is in not having to write them every time."

---

## What's inside (100 prompts, 10 categories)

| # | Category | Count | Sample prompt titles |
|---|---|---|---|
| 1 | Writing | 12 | Cut by 30%, Rewrite for skimmers, Subject lines, Brand voice rewrite |
| 2 | Email | 10 | Cold outreach, Cold reply, Apology email, Saying no, Internal escalation |
| 3 | Research | 10 | Pre-mortem, Steel-man critique, Competitive teardown, Topic primer |
| 4 | Decision-making | 8 | Argue both sides, Surface assumptions, 80/20 audit, Reversibility check |
| 5 | Career / job | 10 | Tailor resume to URL, Cover letter, Interview prep, Salary negotiation |
| 6 | Productivity | 10 | Monday roast, Calendar reorder, Backlog triage, Friday reflection |
| 7 | Code / dev | 10 | Refactor for readability, Edge case finder, Doc-comment writer, PR self-review |
| 8 | Sales / outreach | 8 | Discovery questions, Demo script, Objection-handling cheat sheet |
| 9 | Content / social | 12 | TikTok hook generator, Carousel from blog, Tweet thread from transcript |
| 10 | Operations | 10 | SOP from a process recording, Onboarding doc, Meeting recap to plan |

Total: 100 prompts.

---

## Format spec (every prompt follows this)

```markdown
## [Prompt name]

**When to use:** [one sentence]
**What you paste alongside it:** [your draft / URL / context]
**What you get back:** [expected output shape]

---

[The actual prompt — copy-paste ready, no placeholders to fill manually unless flagged with `<like this>`]

---

**Example output (truncated):**
[3-line sample of what the prompt produces]

**Pro tip:** [one variation, one upgrade, or one common pitfall]
```

This format is the unlock. Most prompt packs are unstructured walls of text. Yours is a reference manual.

---

## Build order (Days 7–20)

| Day | Build task |
|---|---|
| 7  | Outline all 100 prompts (titles only). Start collecting drafts. |
| 8–10 | Draft prompts 1–40 (Writing, Email, Research). |
| 11–13 | Draft prompts 41–70 (Decision-making, Career, Productivity). |
| 14 | Build the Notion page structure. Set up Gumroad listing in draft. |
| 15–17 | Draft prompts 71–100 (Code, Sales, Content, Operations). |
| 18 | Edit pass 1: each prompt tested in Claude AND ChatGPT. Cull anything that doesn't work in both. |
| 19 | Edit pass 2: re-run every prompt with a fresh chat — does it still work without context? |
| 20 | Final formatting + PDF export. Set up checkout. Test purchase. |
| 21 | Launch. |

---

## Delivery (pick one)

### Recommended: Gumroad
- $0/month, takes a small % per sale
- Auto-delivers PDF + a Notion-page link
- Refunds handled in dashboard
- Decent landing page builder (or roll your own — see below)

### Alternative: Stan.store
- Better link-in-bio integration
- Higher monthly cost; flat-fee tier
- Pick if your TikTok bio link is already Stan

### Skip: Lemon Squeezy
- Excellent product, but EU-VAT setup adds a Day-21 launch risk if you've never done it before.
- Use it for v2.

### Avoid: selling via DM, Stripe-only checkout, your own custom backend
- All of these slow Day-21 launch and absorb time you don't have.

---

## Landing page spec

> Pull the actual design system rules from `ui-ux-pro-max` (the design-intelligence skill referenced in the kit) — the patterns below are the high-level shape. The skill has tested color palettes, font pairings, and section orders for digital products specifically.

### Pattern: **"Hero + Problem-Agitate-Solve + Proof + CTA"**

(This is one of the highest-converting landing patterns for sub-$50 digital products in the productivity / creator-economy space.)

### Section order

1. **Hero (above fold)**
   - Headline: "100 plug-and-play prompts that make ChatGPT and Claude actually work."
   - Sub: "Stop staring at an empty chat box. Open the stack, copy, paste, ship."
   - Primary CTA: "Get The Prompt Stack — $27" (or $19 for early access)
   - Visual: 3 prompt cards mocked up
   - Trust micro-line below CTA: "7-day refund. No questions."

2. **Problem statement**
   - "You already use ChatGPT. You're using maybe 20% of it. The rest of the time you're rewriting the same prompt from scratch."

3. **Agitate**
   - 3 bullet points naming specific painful moments: cold email writing, refactoring code, weekly review.

4. **Solve (what's inside)**
   - The 10-category table from above, as a visual grid.
   - "100 prompts. Every prompt: when to use it, what to paste with it, what you'll get back."

5. **Proof (Day-21 minimum: 1 testimonial)**
   - Beta-tester quote. Mark "beta tester" — never fake a testimonial.
   - Add 2 more in the first week post-launch as buyers come in.

6. **Sample prompt (preview)**
   - Show 1 full prompt — front to back. Format-as-spec.
   - This is the conversion lever. "If this one is this useful, the other 99 are too."

7. **CTA repeat (above the fold for scrollers)**
   - Same button. Trust line. Refund policy.

8. **FAQ (3 questions max)**
   - Q: Will this work in Claude or only ChatGPT? A: Both. Tested in both.
   - Q: Is this just one PDF? A: No — Notion page (always updated) + PDF mirror.
   - Q: What if it doesn't work for me? A: 7-day refund. Reply to the receipt email.

### Color palette (pull from `ui-ux-pro-max` `colors.csv`, "Micro SaaS" or "Indie Product" row)

Default starting point (replace with skill's recommendation when you build):
- Primary: `#6366F1` (indigo) — CTA buttons
- Background: `#FAFAFA` (light) or your brand `#0B0B0F` (dark) — pick one and stick to it
- Text: high-contrast (`#1E1B4B` on light, `#FFFFFF` on dark)
- Accent / highlight: `#FFD60A` (matches your video brand) — for hero word emphasis only

### Typography (pull from `ui-ux-pro-max` `typography.csv`, "Modern Professional" pairing)

- Heading: Poppins (700)
- Body: Open Sans (400/600)
- Both via Google Fonts. One CSS import.

### Anti-patterns (do not ship the page if any of these are present)

- AI-purple gradient backgrounds. Read as "AI slop."
- Animated gradient text. Distracts from the offer.
- Stock illustrations of people pointing at laptops. Use mockups of the actual product.
- A second "newsletter signup" form on the same page as the buy button. Splits intent.
- A countdown timer that resets on page reload. Disqualifies your trust.
- Multiple CTAs above the fold ("Buy now" + "Sign up free" + "Demo"). One CTA. One.

---

## Pricing logic

| Tier | Price | When live | Why |
|---|---|---|---|
| Early access | $19 | First 24h after launch (Day 21–22 9 AM) | Rewards waitlist, creates urgency |
| Standard | $27 | Day 22 onward | Anchor price |
| Lifetime updates included | (no extra cost) | Always | Cheap promise; high LTV signal |

**Do not discount further for 30 days post-launch.** Discounting trains buyers to wait. If sales are slow at $27, fix the page or the offer — don't drop the price.

**Future tiers (post Day-30 only):**
- Bundle 2 packs at $39 (when v2 ships)
- Done-for-you "Run-the-stack" service at $197 (high-touch, low-volume — only if demand surfaces)

---

## Refund policy (write this once, paste in welcome email + page)

> 7-day refund, no questions asked. Reply to your receipt email with the word "refund" and we send the refund within 24 hours. We'd rather you not buy than you buy and feel cheated.

This wording converts better than legalese, generates negligible refund rates (typically <5% for sub-$30 productivity products), and protects against chargebacks.

---

## Day-21 launch-day asset checklist

- [ ] Notion page (canonical) — 100 prompts in spec format
- [ ] PDF mirror exported (use Notion's PDF export → clean up in Canva or Affinity)
- [ ] Landing page live (Gumroad, Carrd, or Stan)
- [ ] Stripe / Gumroad checkout tested twice (with a real card; refund yourself)
- [ ] Welcome email triggers on purchase, includes Notion link + PDF + refund clause
- [ ] Affiliate links audited inside the prompt pack — every "use this tool" reference uses your affiliate link
- [ ] At least 1 visible testimonial
- [ ] Refund policy stated on page + in email
- [ ] Price tier ($19 early access vs $27 standard) confirmed working end-to-end
- [ ] Receipt email sender address is a real one you check (not noreply@)

---

## Post-launch metrics (track for first 14 days)

| Metric | Target | Action if missed |
|---|---|---|
| Sales (first 24h) | ≥ 25 | Re-cut hero. Reshoot launch video. |
| Conversion rate (page → sale) | ≥ 3% | Page-level fix: testimonial + sample prompt placement. |
| Refund rate | ≤ 5% | Survey refunders. Tighten product. |
| Affiliate clicks from inside the pack | ≥ 1 / sale | Reword in-product CTAs. |
| NPS / "would you recommend" | ≥ 8 | One-question survey on Day 7 post-purchase. |

If 3 of 5 are missed → the offer needs surgery, not the marketing. Revisit the hero benefit before relaunching.
