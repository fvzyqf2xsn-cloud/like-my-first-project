# 05 — Delivery System

Deliver well and you keep clients on retainer. Deliver chaotically and you spend all your time fighting fires instead of selling. The goal of this system: **every project runs the same way, every time.**

---

## 1. Onboarding (first 48 hours after they sign)

### Hour 0 — Confirmation email
Sent within 1 hour of signed contract + first invoice paid.

```
Subject: We're on — here's what happens next

[First name] —

Welcome aboard. Here's the next 72 hours:

1. Within 24h: I'll send a Notion welcome kit with the briefing form, our shared file structure, and our project Slack channel (if we're using Slack).
2. Within 48h: 30-min kickoff call to walk through the brief together (Calendly link below).
3. Day 3: I disappear into research + strategy. You won't hear from me for ~5 days. That's normal.
4. Day 8: First batch of copy in your inbox.

Kickoff call link: [Calendly]
Klaviyo access — please add me as an Owner: [your-work-email]. Setup guide: [link]

Excited to get to work.

[Your name]
```

### Hour 0–24 — Send the welcome kit
Single Notion page (duplicate from a master template) with:
- Project timeline (visual: 3-week Gantt)
- Briefing form link (see §2)
- Shared Google Drive folder link
- Slack channel link (or "We'll communicate via email — please reply within 24h on revision rounds")
- Single source-of-truth list: your contact info, working hours, response-time SLA (24h business days), how to escalate urgent stuff
- "What I need from you" checklist: Klaviyo access, Shopify Analytics access (read-only), brand guidelines, last 90 days of campaign data, top 10 customer reviews, any existing brand voice docs

### Hour 24–48 — Kickoff call (30 min)

Agenda:
1. **0–5 min:** re-confirm scope and timeline.
2. **5–20 min:** walk through the briefing form together. Don't just send it — fill it out live with them. You'll get 10x the depth.
3. **20–25 min:** voice-of-customer dive. Pull up their reviews on screen, ask "which of these reviews makes you proudest? Why?"
4. **25–30 min:** confirm next checkpoint (Day 8 first draft) and end the call.

After the call: send a recap email with the agreed brief, the deliverables list, and the next checkpoint date.

---

## 2. Briefing form template

This is the single document that prevents 80% of revisions. Use Notion, Tally, or a shared Google Doc.

### Sections + sample questions

**Brand**
1. Brand name + URL
2. One-sentence brand description (as if explaining at a dinner party)
3. Founder story — why does this brand exist?
4. Top 3 competitors + what makes you different from each
5. Brand voice in 3 adjectives (and 3 adjectives you are NOT)
6. Any existing brand voice docs? (upload)

**Product**
7. Top 3 SKUs by revenue + why each sells
8. Average order value
9. Top objections customers have before buying
10. Top reasons customers churn / don't come back
11. Pricing strategy — when do you discount, when do you not?

**Customer**
12. Describe your #1 customer in detail (name, age, day-in-life)
13. What were they doing/using/buying before they found you?
14. Top 5 customer reviews — paste them here verbatim
15. Top 3 phrases customers use that you've noticed

**Email**
16. Current email % of revenue
17. Current welcome flow conversion rate (if you know it)
18. What flows exist today + are they performing
19. Top 3 best-performing past campaigns (subject line + screenshot)
20. Any campaigns or angles that bombed?
21. What % of list is engaged in the last 90 days?
22. Any topics, words, or angles that are off-limits?

**Project goals**
23. What does success look like in 60 days?
24. What does success look like in 6 months?
25. Anything else I should know that no one else has asked you?

The last question is the most important. Most clients answer it with the actual brief.

---

## 3. The copywriting workflow (SOP)

### Phase 1 — Research (Days 1–3)

- [ ] Read briefing form 2x.
- [ ] Read every Trustpilot / Google / Amazon review for top 3 SKUs (target: 100 reviews minimum).
- [ ] Mine 30+ specific customer phrases into a "voice swipe" doc.
- [ ] Sign up for the brand's list + 5 closest competitors. Screenshot every email for 5 days.
- [ ] Audit current Klaviyo flows + recent campaigns. Note: open rates, click rates, conversion rates, revenue per recipient.
- [ ] Build a 1-page strategy doc (see §4).

### Phase 2 — Strategy (Day 3)

Send the strategy doc to the client. Get sign-off via email **before writing a single word**.

### Phase 3 — Outline (Day 4)

For each email in the build:
- Goal (read, click, buy, build affinity?)
- Audience (segment)
- Trigger / send time
- Subject line directions (3 options)
- Body structure (hook → story → mechanism → CTA, or whichever frame fits)
- CTA

Send outline to client. Optional async approval (don't block on this; flag for "review during draft phase if there's a concern").

### Phase 4 — Draft (Days 5–10)

- [ ] Write all emails in a single shared Google Doc.
- [ ] Use Klaviyo merge tags inline (`{{ first_name|default:'there' }}`) so client can visualize the live version.
- [ ] One email per page. Subject line + preview text + body + CTA labelled clearly.
- [ ] After draft 1, walk away for 24h. Read out loud the next morning. Edit ruthlessly.
- [ ] Run through QC checklist (§6) before delivery.

### Phase 5 — Delivery (Day 11)

- [ ] Send Loom (5–7 min) walking through your strategy choices + how to read the doc.
- [ ] Email body: "Drafts attached. Loom walkthrough above. Two rounds of revisions included — please consolidate feedback into the doc as comments rather than email replies. Revision deadline: [date 5 days from send]."

### Phase 6 — Revisions (Days 12–17)

- 2 rounds maximum.
- Each round = 1 consolidated batch of feedback in the doc, returned within your response SLA.
- Anything beyond 2 rounds = $150/hr add-on (state this in the contract).

### Phase 7 — Build (Days 18–20)

- [ ] Build all emails in Klaviyo.
- [ ] Set up segments, triggers, send-time delays, A/B tests on subject lines.
- [ ] Test send each email to yourself + client.
- [ ] QA on mobile (~75% of opens).
- [ ] Set flows to "Live" only after client signs off.

### Phase 8 — Handoff (Day 21)

- [ ] 30-min handoff call walking through what's live, how to read the reports, what to test next.
- [ ] Send handoff doc: what's built, where it lives, recommended next steps, reporting cadence.
- [ ] Pitch the retainer. (See `04-sales.md`.)
- [ ] Send invoice for second 50%.

---

## 4. Strategy doc template (1 page)

```markdown
# [Brand] — Retention Strategy v1

## Core insight
The single line that drives the whole strategy. e.g., "Customers buy [Brand] because of the founder story, but the current welcome flow leads with discount — we're underutilizing the strongest asset."

## Voice
3 adjectives. 3 anti-adjectives. 3 sample phrases pulled from reviews.

## Flow architecture
- Welcome (5 emails) — purpose: turn new subs into 1st-time buyers within 14 days
  - Email 1 (sent: instantly) — purpose: confirm + pattern-interrupt the discount expectation
  - Email 2 (sent: +1d) — purpose: founder story
  - Email 3 (sent: +3d) — purpose: top SKU social proof
  - Email 4 (sent: +5d) — purpose: address #1 objection
  - Email 5 (sent: +7d) — purpose: soft offer with stack-on (free shipping + bundle, NOT discount)

[Repeat for AC, BA, PP, WB.]

## What we're NOT doing
- No "10% off" in welcome
- No SMS opt-in until email 4
- No abandoned cart discount until cart 3+

## Success metrics (60 days)
- Welcome flow conversion rate: from X% to Y%
- Email % of revenue: from X% to Y%
- Flow revenue per recipient: from $X to $Y
```

---

## 5. Revision system

Two free rounds. State this in the contract, the kickoff call, the handoff email, and the doc itself.

### Revision rules to share upfront
1. All feedback consolidated into the doc as comments. No Slack DMs, no fragmented emails.
2. One revision = one consolidated round. If feedback comes in piecemeal, your response clock resets.
3. Subjective rewrites > 30% of the email = scope change, billed at $150/hr.
4. Strategic pivots (e.g., "actually let's restructure the whole flow") = new project.

If you don't enforce these rules, you will work for free for two extra weeks on every project. Enforce them politely but every time.

### Polite enforcement script
> "Hey [First name] — happy to take this on. Just a heads-up: this is a strategic pivot vs. a revision (the new direction changes the architecture of emails 2–4). Want to scope this as a small add-on? My estimate is ~6 hours, $900. If yes, I can fold it into the current timeline."

---

## 6. Quality control checklist (before any delivery)

**Strategy**
- [ ] Every email maps to a stated goal
- [ ] Each email earns its place in the flow (no filler)
- [ ] Send timing makes sense for the customer journey
- [ ] Segmentation logic is documented

**Copy**
- [ ] No clichés ("game-changer," "level up," "in today's fast-paced world")
- [ ] Subject lines pass the "would I open this?" test
- [ ] Preview text is written, not auto-pulled
- [ ] CTAs are specific (not "Click here" / "Shop now")
- [ ] Voice matches brief and review swipes
- [ ] Read out loud — no awkward sentences
- [ ] No "we" when "you" works
- [ ] Every claim backed by something

**Technical**
- [ ] Merge tags work (test send proves it)
- [ ] Mobile renders correctly
- [ ] Links go to the right pages
- [ ] UTMs added to every link
- [ ] Unsubscribe link present
- [ ] Image alt text written

**Delivery**
- [ ] Loom walkthrough recorded
- [ ] Doc shared with comment access (not edit)
- [ ] Revision deadline stated
- [ ] Next checkpoint stated

---

## 7. Timelines (default project)

| Day | Milestone |
|-----|-----------|
| 0 | Contract signed, 50% invoice paid |
| 1 | Welcome kit sent |
| 2 | Kickoff call |
| 3 | Strategy doc sign-off |
| 4 | Outline sent |
| 8–10 | First draft delivered |
| 11–14 | Revision round 1 |
| 14–16 | Revision round 2 |
| 17–20 | Klaviyo build + QA |
| 21 | Handoff call + final invoice |

If you're more than 2 days behind on any milestone, **proactively tell the client.** Silent slippage is the #1 trust-killer. A heads-up email costs you nothing and builds enormous trust.

---

## 8. Delivery red flags (when to fire a client)

Fire a client (politely, finish the current project, don't renew) if:
- They consistently miss revision deadlines, then blame you for the timeline.
- They send fragmented Slack feedback at 11pm.
- They negotiate scope after the fact ("can you also do…").
- They question every strategic decision without engaging with the rationale.
- They pay invoices late more than once.

Bad clients eat the time you'd use to land 2 better clients. Don't tolerate them past the first project.
