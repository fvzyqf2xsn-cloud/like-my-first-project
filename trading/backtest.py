"""Vectorised backtester with realistic metrics.

This is a *long-only* end-of-day backtester. Signals generated at close
of bar N are executed at close of bar N (a small simplification — in
reality you'd execute at the open of bar N+1, which is roughly the
same on long horizons but slightly more conservative on short ones).

Metrics reported:
    total_return  — final / initial - 1
    cagr          — annualised return
    sharpe        — annualised, assumes 252 bars/yr by default
    max_drawdown  — peak-to-trough worst case
    win_rate      — % of completed round-trip trades that were profitable
    num_trades    — number of completed round-trips
"""

from __future__ import annotations

import math
from dataclasses import dataclass, asdict
from typing import Dict, List


@dataclass
class Metrics:
    total_return: float
    cagr: float
    sharpe: float
    max_drawdown: float
    win_rate: float
    num_trades: int
    final_equity: float

    def as_dict(self) -> Dict[str, float]:
        return asdict(self)


def backtest(
    prices: List[float],
    signals: List[int],
    initial_capital: float = 1000.0,
    fee_bps: float = 10.0,
    bars_per_year: int = 252,
) -> Metrics:
    """Run a long-only backtest.

    fee_bps: round-trip transaction cost in basis points (10 bps = 0.10%).
        Real UK retail platforms charge anywhere from 0 (Trading 212) to
        ~50 bps (some funds + FX). 10 bps is a reasonable middle.
    """
    if len(prices) != len(signals):
        raise ValueError("prices and signals must be same length")
    if len(prices) < 2:
        raise ValueError("need at least 2 bars")

    fee = fee_bps / 10_000.0
    equity = [initial_capital]
    position = 0  # 0 = cash, 1 = long
    entry_price = 0.0
    trades: List[float] = []  # P&L per round-trip in %

    for i in range(1, len(prices)):
        # Update equity based on yesterday's position.
        ret = (prices[i] - prices[i - 1]) / prices[i - 1] if position else 0.0
        equity.append(equity[-1] * (1.0 + ret))

        # Act on yesterday's signal (no look-ahead).
        prev_sig = signals[i - 1]
        if position == 0 and prev_sig == 1:
            position = 1
            entry_price = prices[i]
            equity[-1] *= 1.0 - fee
        elif position == 1 and prev_sig != 1:
            position = 0
            trades.append((prices[i] / entry_price) - 1.0)
            equity[-1] *= 1.0 - fee

    if position == 1:
        trades.append((prices[-1] / entry_price) - 1.0)

    final = equity[-1]
    total_return = final / initial_capital - 1.0
    years = max(len(prices) / bars_per_year, 1e-9)
    cagr = (final / initial_capital) ** (1.0 / years) - 1.0 if final > 0 else -1.0

    rets = [
        (equity[i] / equity[i - 1]) - 1.0
        for i in range(1, len(equity))
        if equity[i - 1] > 0
    ]
    if len(rets) > 1:
        mean = sum(rets) / len(rets)
        var = sum((r - mean) ** 2 for r in rets) / (len(rets) - 1)
        sd = math.sqrt(var)
        sharpe = (mean / sd) * math.sqrt(bars_per_year) if sd > 0 else 0.0
    else:
        sharpe = 0.0

    peak = equity[0]
    max_dd = 0.0
    for v in equity:
        if v > peak:
            peak = v
        dd = (v - peak) / peak if peak > 0 else 0.0
        if dd < max_dd:
            max_dd = dd

    wins = sum(1 for t in trades if t > 0)
    win_rate = wins / len(trades) if trades else 0.0

    return Metrics(
        total_return=total_return,
        cagr=cagr,
        sharpe=sharpe,
        max_drawdown=max_dd,
        win_rate=win_rate,
        num_trades=len(trades),
        final_equity=final,
    )


def format_metrics(m: Metrics, label: str = "") -> str:
    title = f" {label} " if label else " "
    line = "-" * 50
    return (
        f"{line}\n"
        f"|{title.center(48)}|\n"
        f"{line}\n"
        f"  Final equity   : £{m.final_equity:>10,.2f}\n"
        f"  Total return   : {m.total_return * 100:>10.2f}%\n"
        f"  CAGR           : {m.cagr * 100:>10.2f}%\n"
        f"  Sharpe (ann.)  : {m.sharpe:>10.2f}\n"
        f"  Max drawdown   : {m.max_drawdown * 100:>10.2f}%\n"
        f"  Win rate       : {m.win_rate * 100:>10.2f}%\n"
        f"  # trades       : {m.num_trades:>10d}\n"
        f"{line}"
    )
