"""CLI entry point: `python -m trading <command>`.

Commands
--------
    plan       Produce a £-allocation plan and trading rules for a £1k account.
    backtest   Backtest a strategy on an OHLCV CSV (or synthetic data).
    signals    Print the current signal from each strategy for a CSV.
    demo       Run a full end-to-end demo with synthetic data.

This is NOT financial advice. See TRADING.md.
"""

from __future__ import annotations

import argparse
import sys
from typing import List

from . import data as dat
from . import strategies as strat
from .backtest import backtest, format_metrics
from .portfolio import (
    allocate,
    diversified_buckets,
    equal_weight,
    inverse_volatility,
)


DISCLAIMER = (
    "+----------------------------------------------------------------+\n"
    "|  NOT FINANCIAL ADVICE.                                         |\n"
    "|  Past performance does not predict future returns.             |\n"
    "|  Backtests overstate real-world results (no slippage, no       |\n"
    "|  emotion, no missed bars, no tax). Capital at risk.            |\n"
    "+----------------------------------------------------------------+"
)


def _all_strategies() -> List:
    return [
        strat.SMACrossover(fast=10, slow=30),
        strat.RSIReversion(window=14, oversold=30, overbought=70),
        strat.MomentumBreakout(window=20, threshold=0.05),
        strat.MACDTrend(),
        strat.BollingerMeanReversion(window=20, num_std=2.0),
    ]


def cmd_plan(args: argparse.Namespace) -> int:
    capital = args.capital
    profile = args.profile

    buckets = diversified_buckets()
    if profile not in buckets:
        print(f"Unknown profile {profile!r}. Pick one of: {list(buckets)}")
        return 2

    universe = dat.build_universe(seed=args.seed)

    # Strategic weights from the chosen profile.
    strategic = buckets[profile]

    # Tactical tilt: inverse-volatility within the same buckets, then
    # blend 70% strategic / 30% tactical.
    rets_by_asset = {
        a: dat.daily_returns(universe[a].closes) for a in strategic
    }
    tactical = inverse_volatility(rets_by_asset)
    blended = {
        a: 0.7 * strategic[a] + 0.3 * tactical.get(a, 0.0) for a in strategic
    }

    positions = allocate(capital, blended, min_position=10.0)

    print(DISCLAIMER)
    print()
    print(f"Profile         : {profile}")
    print(f"Capital         : £{capital:,.2f}")
    print(f"Strategy blend  : 70% strategic + 30% inverse-volatility tactical")
    print()
    print(f"{'Asset':28} {'Weight':>8}  {'£':>10}")
    print("-" * 50)
    for p in positions:
        print(f"{p.asset:28} {p.weight * 100:>7.2f}%  £{p.pounds:>9,.2f}")
    print("-" * 50)
    print(f"{'TOTAL':28} {sum(p.weight for p in positions) * 100:>7.2f}%  "
          f"£{sum(p.pounds for p in positions):>9,.2f}")
    print()
    print("Trade rules")
    print("-----------")
    print("  Rebalance     : monthly, or when any weight drifts > 5pp.")
    print("  Entry         : market order on rebalance day, split across week.")
    print("  Stop-loss     : portfolio-level, exit risk assets if 20% drawdown.")
    print("  Tactical sig. : 10/30 SMA crossover on each ETF; reduce equity by")
    print("                  half when fast SMA < slow SMA (trend filter).")
    print("  Position size : never > 60% of capital in any single asset.")
    print()
    print("Expected outcome (rough, from 70-yr asset-class averages)")
    print("---------------------------------------------------------")
    exp = {
        "conservative": "  ~4-6% / yr,  worst-year drawdown roughly -15%",
        "balanced":     "  ~5-8% / yr,  worst-year drawdown roughly -25%",
        "aggressive":   "  ~6-10% / yr, worst-year drawdown roughly -40%",
    }[profile]
    print(exp)
    print()
    print("Reality check: on £1,000 a 'good year' is roughly +£60.")
    print("Anyone promising you +£500/month on £1k is selling you something.")
    return 0


def cmd_backtest(args: argparse.Namespace) -> int:
    if args.csv:
        bars = dat.load_csv(args.csv)
    else:
        bars = dat.synthetic_bars(days=args.days, seed=args.seed)
    closes = bars.closes

    strategies = {
        "sma_10_30": strat.SMACrossover(fast=10, slow=30),
        "rsi_14":    strat.RSIReversion(),
        "momentum":  strat.MomentumBreakout(),
        "macd":      strat.MACDTrend(),
        "bollinger": strat.BollingerMeanReversion(),
    }

    print(DISCLAIMER)
    print()
    print(f"Bars            : {len(closes)}  "
          f"({bars.dates[0]} -> {bars.dates[-1]})")
    print(f"Initial capital : £{args.capital:,.2f}")
    print()

    # Buy-and-hold baseline.
    bh_signals = [1] * len(closes)
    bh = backtest(closes, bh_signals, args.capital, fee_bps=args.fee_bps)
    print(format_metrics(bh, "Buy & Hold"))

    for name, s in strategies.items():
        sig = s.generate(closes)
        m = backtest(closes, sig, args.capital, fee_bps=args.fee_bps)
        print(format_metrics(m, name))

    # Ensemble.
    ens = strat.ensemble_vote(closes, list(strategies.values()))
    m_ens = backtest(closes, ens, args.capital, fee_bps=args.fee_bps)
    print(format_metrics(m_ens, "Ensemble vote"))

    print()
    print("Note: any strategy that beats Buy & Hold here may just be lucky on")
    print("this random walk. Re-run with --seed <N> for different seeds and")
    print("you'll see the 'edge' often disappears. That's how markets work.")
    return 0


def cmd_signals(args: argparse.Namespace) -> int:
    if args.csv:
        bars = dat.load_csv(args.csv)
    else:
        bars = dat.synthetic_bars(days=args.days, seed=args.seed)
    closes = bars.closes
    last_date = bars.dates[-1]

    print(DISCLAIMER)
    print()
    print(f"As of {last_date} (close = {closes[-1]:.4f}):")
    print()
    print(f"{'Strategy':30} {'Signal':>10}")
    print("-" * 42)
    for s in _all_strategies():
        sig = s.generate(closes)[-1]
        label = {1: "LONG", 0: "FLAT", -1: "SHORT"}[sig]
        print(f"{type(s).__name__:30} {label:>10}")
    ens = strat.ensemble_vote(closes, _all_strategies())[-1]
    print("-" * 42)
    print(f"{'ENSEMBLE (majority vote)':30} "
          f"{ {1: 'LONG', 0: 'FLAT', -1: 'SHORT'}[ens]:>10}")
    return 0


def cmd_demo(args: argparse.Namespace) -> int:
    print("\n=== STEP 1: Portfolio plan for £1,000 (balanced) ===\n")
    cmd_plan(argparse.Namespace(capital=1000.0, profile="balanced", seed=42))
    print("\n=== STEP 2: Backtest on synthetic data ===\n")
    cmd_backtest(argparse.Namespace(
        csv=None, days=750, seed=42, capital=1000.0, fee_bps=10.0
    ))
    print("\n=== STEP 3: Today's signals on synthetic data ===\n")
    cmd_signals(argparse.Namespace(csv=None, days=750, seed=42))
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="python -m trading",
        description="Portfolio planning + strategy backtesting toolkit.",
    )
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_plan = sub.add_parser("plan", help="Produce £-allocation plan.")
    p_plan.add_argument("--capital", type=float, default=1000.0)
    p_plan.add_argument(
        "--profile", choices=["conservative", "balanced", "aggressive"],
        default="balanced",
    )
    p_plan.add_argument("--seed", type=int, default=42)
    p_plan.set_defaults(func=cmd_plan)

    p_bt = sub.add_parser("backtest", help="Backtest strategies.")
    p_bt.add_argument("--csv", type=str, default=None,
                      help="OHLCV CSV path. Omit for synthetic data.")
    p_bt.add_argument("--days", type=int, default=750)
    p_bt.add_argument("--seed", type=int, default=42)
    p_bt.add_argument("--capital", type=float, default=1000.0)
    p_bt.add_argument("--fee-bps", type=float, default=10.0)
    p_bt.set_defaults(func=cmd_backtest)

    p_sig = sub.add_parser("signals", help="Today's signals.")
    p_sig.add_argument("--csv", type=str, default=None)
    p_sig.add_argument("--days", type=int, default=750)
    p_sig.add_argument("--seed", type=int, default=42)
    p_sig.set_defaults(func=cmd_signals)

    p_demo = sub.add_parser("demo", help="Full end-to-end demo.")
    p_demo.set_defaults(func=cmd_demo)

    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
