# Trading toolkit — honest portfolio + backtester for £1,000

A self-contained Python module (`trading/`) that:

1. **Allocates** a starting pot (default £1,000) across asset-class buckets
   using risk-aware weighting.
2. **Generates signals** from classical indicators (SMA, EMA, RSI, MACD,
   Bollinger, ATR, momentum).
3. **Backtests** those signals on historical (or synthetic) price data
   and reports CAGR, Sharpe, max drawdown, win-rate, trade count.
4. **Combines** the strategies via majority-vote ensemble.

Pure Python stdlib — no `pip install` step.

---

## The honest part — read this first

**There is no formula that wins.** If there were, the people running
hedge funds with PhDs in stochastic calculus and £100m of GPU time would
have found it and arbitraged it away before you opened your trading app.

What this toolkit gives you is the same set of building blocks those
professionals use, *honestly applied*:

- A diversified portfolio that historically returns 5–8% per year on a
  balanced profile, with periodic 25%+ drawdowns. On £1,000 that's
  roughly **+£50–£80 in a good year**, and **−£250 in a bad one**.
- Backtests that include transaction fees so you can see whether a
  strategy *would have* added value, not whether you can dream up profits.
- A reality check at the bottom of every output: most active strategies
  underperform "buy and hold the whole market" once costs are included.

If you want a number to anchor on: **assume 6% per year, expect any
single year to land anywhere from −30% to +30%**. Anyone telling you
otherwise — including any AI — is either confused or lying.

---

## Quick start

```bash
# Allocation plan for £1,000, balanced profile
python -m trading plan --capital 1000 --profile balanced

# Backtest on synthetic 750-day data
python -m trading backtest --capital 1000

# Backtest your own OHLCV CSV
python -m trading backtest --csv trading/data/sample_prices.csv

# What signals would each strategy fire today?
python -m trading signals --csv trading/data/sample_prices.csv

# Full end-to-end demo
python -m trading demo

# Run the test suite
python -m unittest discover -s trading/tests
```

---

## Profiles

`python -m trading plan --profile {conservative,balanced,aggressive}`

| Profile      | Equity | Bonds | Gold | Crypto | Cash | Expected | Worst drawdown |
| ------------ | -----: | ----: | ---: | -----: | ---: | -------- | -------------- |
| conservative | 40%    | 40%   | 15%  | 0%     | 5%   | 4–6% /yr | ~ −15%         |
| balanced     | 60%    | 20%   | 10%  | 5%     | 5%   | 5–8% /yr | ~ −25%         |
| aggressive   | 75%    | 0%    | 10%  | 10%    | 5%   | 6–10%/yr | ~ −40%         |

These are **strategic** weights. The toolkit overlays an **inverse-volatility
tactical tilt** (70/30 blend) so calm assets get a marginally bigger slice.

The bucket names (`global_equity_etf`, `gilts_or_bond_etf`, etc.) are not
tickers. Pick low-cost ETFs that track each bucket on whatever UK platform
you use. Examples (NOT recommendations — do your own due diligence):

- `global_equity_etf` → VWRP, VWRL, ISAC
- `gilts_or_bond_etf` → IGLT, VGOV, SAAA
- `gold_etf` → SGLN, PHGP
- `small_cap_or_tech_etf` → IWFM, EQQQ
- `crypto_btc` → only via a regulated exchange; remember it can drop 80%

---

## The "machine"

The CLI's `plan` output gives you:

1. £ allocations per bucket
2. Rebalance rule (monthly, or 5pp drift trigger)
3. Trend filter (10/30 SMA — if fast SMA < slow SMA on the equity bucket,
   halve the equity weight until it recrosses up)
4. Portfolio stop-loss (20% drawdown -> exit risk assets to cash)
5. Position-size cap (no single asset > 60% of book)

That is the "winning formula", with two caveats:

- "Winning" means "more likely to compound positively over 10+ years
  than picking individual stocks or day-trading". It does NOT mean
  "wins every trade" or "wins every year".
- Following the rules under emotional pressure is harder than building
  the rules. Most retail accounts underperform their own strategy by
  2–4% per year because they panic-sell drawdowns.

---

## What's in `trading/`

| File              | Purpose |
| ----------------- | ------- |
| `indicators.py`   | SMA, EMA, RSI, MACD, Bollinger, ATR, momentum |
| `strategies.py`   | Signal generators + ensemble vote |
| `portfolio.py`    | Equal-weight, inverse-vol, capped Kelly, allocator |
| `backtest.py`     | Long-only vectorised backtest + metrics |
| `data.py`         | CSV loader + synthetic GBM generator |
| `__main__.py`     | CLI (`plan`, `backtest`, `signals`, `demo`) |
| `tests/`          | 18 unit tests covering the maths |

---

## Things this toolkit does NOT do

- Predict future prices.
- Tell you to buy XYZ at 14:32 for £47 profit.
- Account for tax (ISA / GIA / SIPP wrappers materially change outcomes).
- Account for slippage, FX spread, or platform fees beyond a flat
  basis-point assumption.
- Provide live data — you bring your own CSV, or it uses synthetic data.
- Constitute financial advice.

If you want any of those, you need a regulated financial adviser, not
a Python script.

---

## Recommended next steps if you actually have £1,000 to invest

1. Open a **Stocks & Shares ISA** (tax-free up to £20k/year). Trading 212,
   InvestEngine, Vanguard UK, and HL all offer low-cost options.
2. Put 90%+ in a **global multi-asset fund** (e.g. Vanguard LifeStrategy,
   HSBC Global Strategy) or a single global equity ETF. One fund. Done.
3. Use whatever's left to learn — run this backtester, paper-trade,
   read *Common Sense on Mutual Funds* (Bogle) and *The Psychology of
   Money* (Housel).
4. Don't day-trade with money you can't afford to lose. Statistically,
   70–90% of retail day-traders lose money over any given year.

That's it. The boring answer is also the answer that wins.
