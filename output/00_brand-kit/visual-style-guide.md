# Visual Style Guide

The whole point: someone scrolling at 3am, half-asleep, in the dark, recognizes your video in the first 0.4 seconds. That recognition compounds into trust, which compounds into follows.

## Core principle

> Pick rules. Stick to them for 30 days. Iterate after 30, not before.

---

## Color palette

| Role | Hex | Use |
|---|---|---|
| Primary background | `#0B0B0F` (near-black) | Background of all text-on-screen overlays |
| Accent (CTA / emphasis) | `#FFD60A` (warning yellow) | Hook keywords, CTA highlights — high contrast, eye magnet |
| Secondary accent | `#7AE7C7` (mint) | Tool name highlights, "good thing" callouts |
| Body text | `#FFFFFF` (white) | Default caption text |
| Muted text | `#9A9AA8` (cool gray) | Sub-text, source credits |
| Error/warning (sparingly) | `#FF453A` (red) | "Stop using X" / "DO NOT" warnings only |

Banned: gradients, neon pinks, anything that screams "Canva 2021 hustle bro."

---

## Fonts

| Use | Font | Why |
|---|---|---|
| All on-screen captions | **Inter** (Bold, 700) or **TikTok Sans** (Bold) | Maximum legibility at 1080×1920 on a thumb |
| Hook word emphasis | Inter Black (900), italic | Stand out without changing fonts |
| Wordmark / logo lockup | **Space Grotesk** (Medium, 500) | Distinctive on profile pic without being trendy |

If you don't have those, fallback to: **Montserrat Bold** for captions, **DM Sans** for wordmark.

**Never use:** Comic Sans, Impact (overused), thin/light weights (illegible at 720p compression), serifs (poor mobile readability).

---

## Caption / on-screen text rules

1. **Two lines max per caption block.** If it's longer, cut it.
2. **Max 6 words per line.** Read at thumb-scroll speed.
3. **Position:** caption sits in the top 60% of the frame. Bottom is reserved for platform UI (TikTok username, like/comment buttons cover ~25% of bottom).
4. **Stroke + drop shadow:** every caption needs a 4px black stroke and a soft drop shadow. Without it, captions disappear over busy b-roll.
5. **One emphasis word per line max.** Yellow it, italicize it, or bump it +2pt. Two emphasis words = zero emphasis words.
6. **Caption appears 0.1s BEFORE voiceover says it.** Slightly leading audio increases retention (the eye reads, then the ear confirms — feels "smart").
7. **Animate captions in.** Default to a 0.15s fade or quick scale-up (1.0→1.05→1.0). Never use letter-by-letter typewriter (kills pace).

---

## Profile picture

- Solid `#FFD60A` background, black wordmark in Space Grotesk Medium.
- Wordmark is the brand initials only (e.g., "PS" for PromptStack), not the full handle.
- No face. Ever. No mascot animals. No robot icons (cliché).
- Export 1024×1024 PNG. Test it at 32×32 — if you can't read the initials at that size, redo it.

---

## Cover / thumbnail rules (Instagram Reels grid)

Instagram's grid is your second homepage. It must look like a brand on first glance.

1. **Vertical 1:1 cover crop** for grid view. The cover image must be a hand-picked frame, not a random pull.
2. **Every cover has the same template:**
   - Top 60%: a single bold caption (hook word) on `#0B0B0F` background.
   - Bottom 40%: a screen-record screenshot or stock b-roll, cropped tight.
3. **Caption on cover ≤ 4 words.** Examples: "Stop paying for Canva." / "ChatGPT can do this?" / "Free Notion AI alt."
4. **Yellow accent on ONE word per cover.** Maintains grid rhythm.
5. **Avoid:** centered face circles, "subscribe" arrows, red borders, multiple emojis.

After 9 covers, view the grid full-screen and check that they read as a *set*, not a *pile*.

---

## B-roll sourcing

**Allowed sources (all royalty-free, commercial-safe):**
- Pexels (pexels.com/videos)
- Pixabay (pixabay.com/videos)
- Mixkit (mixkit.co/free-stock-video)
- Coverr (coverr.co)
- Your own screen recordings (always preferred when relevant)

**Always preferred:** screen recordings of the actual AI tool doing the thing. Stock b-roll is filler — use sparingly.

**Banned:** stock footage of "people pointing at floating UI," "businessperson in suit smiling at laptop," "robot hands typing." Anything that screams stock kills trust.

---

## Sound

- Voiceover via ElevenLabs (default voice: "Adam" — confident, mid-pace, neutral American).
- Background music: **always** quiet (~-22dB to -18dB), **always** royalty-free, **always** trending if possible (TikTok native sounds boost reach).
- Use the TikTok Commercial Music Library when posting from a Business account, or use trending sounds from a Creator account (more reach).
- Hard cut every 1.5–3 seconds. Pace = retention.

---

## Editing rhythm (every video)

```
0.0s  → cold-open hook (no logo, no intro)
0.3s  → first caption appears (0.1s before VO says it)
1.5s  → first cut (B-roll change)
3.0s  → second cut + caption swap
... cuts every 1.5–3s through full video
final 1s → CTA caption (yellow, full-width)
```

**Banned:**
- Channel intros / outros
- "Subscribe" animations from CapCut templates
- Logo bug in corner (steals attention from the content)
- Slow zoom-in transitions (>0.4s)
- Black frames between cuts

---

## Quick visual sanity check (do this before posting every video)

- [ ] Caption is readable on a phone in sunlight.
- [ ] No element sits in the bottom 25% of the frame (UI safe zone).
- [ ] Cover frame works as an Instagram grid tile.
- [ ] Music is below voiceover at all times.
- [ ] Total video length under 45 seconds (under 30 if Demo or Trend pillar).
- [ ] First frame is not a black flash or logo.

---

## Bonus: cover frames are tiny landing pages

Treat each Instagram cover and TikTok cover image as a **conversion surface**, not a screenshot. The principles below come from a curated UI/UX design system (`ui-ux-pro-max`) — they're written for landing pages but apply 1:1 to covers because both compete for the same eye-tap-or-scroll decision.

### Cover-frame rules

- **One headline. ≤4 words.** Yellow it. Everything else is supporting.
- **Contrast ≥ 7:1** between caption and background. WCAG-AA at minimum, AAA preferred. Test on a 50% brightness phone screen — if it's hard to read, redo it.
- **Anti-patterns to avoid:** AI-purple/pink gradients, neon glows, harsh drop shadows, emojis used as icons (use Lucide / Heroicons SVG outlines instead), red borders, "subscribe" arrows pointing at corners.
- **Effect rule:** one effect per cover. If the caption has a glow, the background is flat. If the background has texture, the caption is plain.
- **Repeatable template.** All 50 covers use the same lockup so the grid reads as one brand.

### Cover-frame template (lock this)

```
┌─────────────────────────┐
│                         │
│   [HOOK WORD]           │   ← top 60%, yellow on near-black
│   [supporting clause]   │   ← white, smaller
│                         │
├─────────────────────────┤
│ [screenshot / b-roll]   │   ← bottom 40%, cropped tight
│                         │
└─────────────────────────┘
```

### When you build the link-in-bio page or the prompt-pack landing page

Pull the actual design system from `ui-ux-pro-max` rather than free-styling — it gives you tested color palettes per product type, font pairings with Google Fonts imports, and section-order patterns optimized for conversion. See `04_monetization/digital-product-spec.md` for the specific pattern this kit ships with.
