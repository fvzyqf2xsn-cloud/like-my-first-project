# Metrics Dashboard

The whole dashboard fits on one screen. Five metrics. Anything more is noise.

> Track in a Notion database, a Google Sheet, or this markdown file. Don't over-engineer it. Spending 5 minutes a day in the dashboard is the entire job.

---

## The five metrics that matter (and only these)

| Metric | What it tells you | Where to find it (TikTok) | Where to find it (Instagram) |
|---|---|---|---|
| **Completion %** | Hook quality + script pacing | Analytics → individual video → "Average watch time" / "Watched full video %" | Reels insights → "Plays" + "Average watch time" |
| **Save rate** | Buyer signal — predicts follow + future purchase | Analytics → "Saves" ÷ "Views" | Reels insights → "Saved" ÷ "Plays" |
| **Follow rate from this video** | Whether the video earned new audience | Analytics → "Followers gained from video" | Reels insights → "Follows" |
| **Comment-reply ratio** | Engagement velocity (algo input) | Manually count: comments / replies sent | Manually count |
| **Bio link clicks** | Funnel health | Linktree / Stan / Carrd dashboard | Linktree / Stan / Carrd dashboard |

That's it. Ignore likes, ignore views (vanity), ignore "shares" alone (saves correlate better with revenue).

---

## Daily log (the only sheet you need)

Maintain this table. One row per video. Fill it 3 hours after posting.

| Day | Video # | Pillar | Platform | Reach @ 3h | Completion % | Save % | New followers | Bio clicks | Top comment to act on |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 001 | Discovery | TT | _ | _ | _ | _ | _ | _ |
| 1 | 001 | Discovery | IG | _ | _ | _ | _ | _ | _ |
| 2 | 002 | Demo | TT | _ | _ | _ | _ | _ | _ |
| 2 | 002 | Demo | IG | _ | _ | _ | _ | _ | _ |
| ... | ... | ... | ... | ... | ... | ... | ... | ... | ... |

**3 hours** is the sweet spot — early enough to learn, late enough to not be noise.

---

## Targets — what "good" looks like

Adjust expectations by week. Week 1 numbers are baseline; growth is in weeks 2–4.

### Week 1 (Days 1–7)
| Metric | Solid | Strong | Hit-it-out |
|---|---|---|---|
| Completion % | ≥ 35% | ≥ 50% | ≥ 65% |
| Save rate | ≥ 2% | ≥ 5% | ≥ 8% |
| Follow rate (per video reach) | ≥ 0.3% | ≥ 0.7% | ≥ 1.5% |
| Bio clicks per post | ≥ 3 | ≥ 10 | ≥ 30 |

### Week 2 (Days 8–14)
| Metric | Solid | Strong | Hit-it-out |
|---|---|---|---|
| Completion % | ≥ 40% | ≥ 55% | ≥ 70% |
| Save rate | ≥ 4% | ≥ 7% | ≥ 12% |
| Follow rate | ≥ 0.5% | ≥ 1% | ≥ 2% |
| Bio clicks per post | ≥ 8 | ≥ 25 | ≥ 75 |

### Week 3 (Days 15–21)
| Metric | Solid | Strong | Hit-it-out |
|---|---|---|---|
| Completion % | ≥ 45% | ≥ 60% | ≥ 75% |
| Save rate | ≥ 5% | ≥ 9% | ≥ 15% |
| Follow rate | ≥ 0.7% | ≥ 1.5% | ≥ 3% |
| Bio clicks per post | ≥ 15 | ≥ 50 | ≥ 150 |

### Week 4 (Days 22–30)
| Metric | Solid | Strong | Hit-it-out |
|---|---|---|---|
| Completion % | ≥ 50% | ≥ 65% | ≥ 80% |
| Save rate | ≥ 6% | ≥ 10% | ≥ 18% |
| Follow rate | ≥ 1% | ≥ 2% | ≥ 4% |
| Bio clicks per post | ≥ 25 | ≥ 100 | ≥ 300 |
| **NEW: Prompt-pack conversions** | ≥ 10 | ≥ 30 | ≥ 75 |

---

## Pivot triggers (do these immediately if hit)

### "Re-cut the hook" trigger
- Completion % below the **Solid** threshold for 3 videos in a row.
- Action: take next video, generate 5 alternative hooks, pick the most contrarian / specific. Re-record voiceover. Re-export.

### "Pillar is dying" trigger
- A single pillar's average save rate is < 50% of overall account average for 5+ videos.
- Action: cut that pillar from the mix for 7 days. Reweight to the strongest pillar.

### "Algo punishment" trigger
- 3 posts in a row at < 30% of your trailing 14-day average reach.
- Action: stop posting for 24 hours. Audit hashtags + captions for spam signals. See "Algo recovery" in `daily-playbook.md`.

### "Funnel broken" trigger
- Bio clicks > 100 in a week but email subscribers < 10.
- Action: the link-in-bio page is leaking. Test the email capture form. Simplify the page. Cut links until only the email opt-in remains.

### "Day-21 launch underperforming" trigger
- Less than 25 sales in the first 24 hours of the prompt pack.
- Action: see `04_monetization/digital-product-spec.md` → "Decision tree at Day 19."

---

## Weekly summary (write this every Sunday — 10 min)

A short markdown block. Append to this file. Don't overthink the format.

```markdown
## Week N Summary (Day X–X)

**Total posts:** ___
**Total reach (sum across all posts):** ___
**Total new followers:** ___
**Total bio clicks:** ___
**Total email subs:** ___
**Total prompt pack sales:** ___ (Week 3+ only)

**Top performer (by save rate):** Video ___
**Bottom performer (by completion %):** Video ___

**Hook lessons:**
- [3 things that worked]
- [1 thing that didn't]

**Decision for next week:**
- [Pillar mix adjustment, if any]
- [Hashtag swaps, if any]
- [Hook formula to double down on]
```

---

## What to ignore (algorithm noise)

- **Likes count.** Predicts nothing.
- **View count alone.** Without completion %, views are vanity.
- **"Shares" without context.** Save rate is a stronger signal than share rate for buying intent.
- **Day-1 metrics.** Wait 3 hours minimum, ideally 24 hours, before drawing conclusions.
- **A single underperforming video.** One bad post is normal. Three in a row is a signal.

---

## Compounding leverage

By Day 30, you should have:
- 30 daily-log rows × 2 platforms = 60+ data points
- A clear top-3 hooks (used to write the next 30)
- A clear winning pillar (used to weight the next 30)
- A clear winning CTA type (used as the default for the next 30)

Day 31+ is built from this data, not from another spec doc. The spec runs out; the data takes over.
