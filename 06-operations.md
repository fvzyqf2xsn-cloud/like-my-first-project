# 06 — Operations System

Set this up in one 4-hour block on Day 1. Don't re-evaluate tools for 90 days.

---

## 1. Tool stack

### Free / cheap (start here, $0–$80/mo total)

| Need | Tool | Cost | Notes |
|------|------|------|-------|
| Email outreach | Instantly.ai | $37/mo | Or Smartlead. Includes warm-up. |
| Outreach domain | Namecheap | $10/yr | Buy a `.co` separate from your main domain |
| LinkedIn | Native | $0 | Premium not needed in months 1–3 |
| Calendar booking | Calendly free | $0 | Upgrade to $12/mo when you need 2+ event types |
| CRM | Notion | $0 | Template in §2 |
| Project management | Notion | $0 | Same workspace |
| Contracts + e-sign | Bonsai or Docsend free / Notion | $0–$25/mo | Or just a Google Doc + Stripe |
| Invoicing + payments | Stripe | 2.9% + $0.30 | Send Stripe Payment Links — no SaaS needed |
| File storage | Google Drive | $0 | 15GB free |
| Doc collaboration | Google Docs | $0 | Standard for client work |
| Async video | Loom free | $0 | 25 videos / 5 min limit; upgrade to $15/mo when you cap out |
| Editing aids | Hemingway + Grammarly free | $0 | |
| AI co-writer | Claude (claude.ai) or ChatGPT | $20/mo | Use for research synthesis, outline drafts, proofreading. Never raw output to client. |
| Landing page | Carrd | $19/yr | Or Framer free |
| Logo + visuals | Canva free | $0 | |
| Prospecting | Apollo free + Hunter free | $0 | 50 contacts/mo each |
| Store data | Store Leads | $30/mo | Optional but worth it after week 2 |
| Klaviyo (sandbox) | Klaviyo free | $0 | Build a personal sandbox account to learn flows |

**Total floor:** ~$60/mo to operate a real business.
**Total ceiling (recommended):** ~$150/mo by month 3.

### Tools you do NOT need

- HubSpot, Pipedrive, ClickUp (Notion does it all at this scale)
- Slack ($0 plan max, only if a client mandates)
- Zapier paid (free tier is enough for now)
- A custom website (Carrd is fine)
- Bookkeeping software (Google Sheet + monthly export from Stripe is enough until you hit $5k/mo)

---

## 2. CRM setup (Notion)

Single Notion database called **"Pipeline"** with these properties:

| Property | Type | Values |
|----------|------|--------|
| Name | Title | Brand / contact name |
| Stage | Select | Prospect → Outreached → Replied → Audit Sent → Booked → Proposal → Closed Won / Closed Lost / Nurture |
| Brand URL | URL | |
| Founder name | Text | |
| Email | Email | |
| LinkedIn | URL | |
| Est. monthly revenue | Select | <$50k / $50k–$100k / $100k–$500k / $500k–$1M / $1M+ |
| Deal size | Number | |
| Last touched | Date | |
| Next touch | Date | |
| Source | Select | Cold email / LinkedIn / Referral / Inbound |
| Notes | Text | |

### Views to build
- **Today** — filter: Next touch ≤ today
- **Active deals** — filter: Stage in [Replied, Audit Sent, Booked, Proposal]
- **Nurture queue** — filter: Stage = Nurture, sorted by Last touched
- **Won pipeline** — filter: Stage = Closed Won (use this to track revenue)

Update the CRM at the end of every workday. Non-negotiable.

---

## 3. Task management

Single Notion database called **"Tasks"** with:

- Task name
- Project (relation → Pipeline or "Internal")
- Status (Todo / Doing / Done)
- Due date
- Priority (P0 / P1 / P2)

**One Doing task at a time.** No multitasking.

### Daily template (duplicate every morning)
```
## [Date] — Day [N]

### P0 (must-do)
- [ ] 30 cold emails sent
- [ ] 20 LinkedIn DMs sent
- [ ] 5 Loom audits recorded
- [ ] All due follow-ups sent

### P1 (client work)
- [ ] [Specific deliverable for active client]

### P2 (build)
- [ ] 1 LinkedIn post published
```

If you don't hit P0 every day, nothing else matters. P0 first, always.

---

## 4. File organization (Google Drive)

```
/Copywriting Business
├── 01_Clients/
│   ├── [Client Name]/
│   │   ├── 00_Contract+Invoices/
│   │   ├── 01_Brief/
│   │   ├── 02_Research+Voice/
│   │   ├── 03_Strategy/
│   │   ├── 04_Drafts/
│   │   ├── 05_Final/
│   │   └── 06_Reports/
├── 02_Templates/
│   ├── Cold-email-templates.md
│   ├── Proposal-template.docx
│   ├── Briefing-form.md
│   ├── Strategy-doc-template.md
│   ├── Welcome-kit.md
│   ├── Contract-template.docx
│   └── Handoff-doc-template.md
├── 03_Swipe-File/
│   ├── Welcome-flows/
│   ├── Abandoned-cart/
│   ├── Browse-abandonment/
│   ├── Post-purchase/
│   ├── Winback/
│   └── Campaigns/
├── 04_Marketing/
│   ├── Case-studies/
│   ├── LinkedIn-content/
│   └── Lead-magnets/
└── 05_Admin/
    ├── Taxes/
    ├── Subscriptions/
    └── Legal/
```

Set this up before client #1. Saves hours every project.

---

## 5. Swipe file system

Best copywriters keep a swipe file. You should have one from Day 1.

### How to build it (15 min/day, 6 days/week for 60 days)
1. Sign up for the lists of 25 best DTC brands in your niche (Liquid Death, Olipop, Death Wish Coffee, Jones Road, Wild, etc.).
2. Every morning, open your swipe inbox. Screenshot the 1–2 emails that made you stop scrolling.
3. Save to `03_Swipe-File/[flow type]/[brand]-[YYYYMMDD].png`.
4. Once a week, write a 3-line analysis of one swipe: "What's the hook? What's the structure? What can I steal?"

After 60 days you have ~120 great emails categorized + understood. This is your unfair advantage in client work.

---

## 6. Automation (basic level only)

Don't go automation-crazy in months 1–3. The only automations that matter:

### Calendly → Notion (via Zapier free)
- New Calendly booking → create row in Pipeline DB with prospect data → set Stage to "Booked"

### Stripe → Notion (manual is fine for now)
- When invoice paid, manually update Pipeline → Closed Won + log revenue

### Email warm-up (Instantly built-in)
- Auto-warm new domain for 14 days before sending real outreach

### Loom audit checklist (Notion template)
- One template page you duplicate per audit, with a checklist of what to cover

That's it. Anything beyond this is procrastination.

---

## 7. Money operations

### First 90 days
- One business bank account (Mercury or Wise — free, online-only). Open it Day 1.
- All client revenue → business account. Pay yourself a fixed transfer to personal weekly.
- All business expenses on a business debit card. No co-mingling.
- Track in a single Google Sheet: Date / Category / Amount / Client (if applicable).
- Set aside 25–30% of every payment for taxes in a separate sub-account.

### When you hit $5k/mo
- Hire a bookkeeper ($150–$250/mo). Don't DIY past this stage.
- Talk to a CPA about S-corp election (US only) — usually saves $5k+/yr in self-employment tax once profitable.

---

## 8. Working hours + structure (the most underrated ops topic)

A solo copywriter without structure works 70 hours, ships nothing, burns out by month 3. Use this default schedule:

| Time | Block |
|------|-------|
| 8:00–9:00 | Plan + 15 swipe inbox + sharpen the saw (read 1 sales letter, 1 case study) |
| 9:00–12:00 | **Outreach block** — 30 emails + 20 DMs + 5 Looms. No client work allowed. |
| 12:00–13:00 | Lunch + walk (no screens) |
| 13:00–17:00 | **Deep work block** — client deliverables only. Phone in another room. |
| 17:00–17:30 | Follow-ups + CRM update + tomorrow's task list |
| 17:30 | Hard stop. Close laptop. |

Two-block days. ~7.5 working hours. Sustainable. **Outreach in the morning, always** — your most important task should be done before lunch.

One half-day off per week for sharpening (read swipes, study craft, write a teardown for LinkedIn).

---

## 9. Weekly review (Friday afternoon, 30 min)

Every Friday, answer in a Notion doc:
1. Outreach numbers — did I hit 150 sends + 25 Looms this week?
2. Revenue closed this week.
3. Pipeline health — how many warm conversations are alive?
4. What killed my close rate this week?
5. What did I learn about the niche?
6. One thing I'll change next week.

This single habit separates the 1% who stick with it from the 99% who quit at week 6.
