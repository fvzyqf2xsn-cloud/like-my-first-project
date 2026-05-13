"""Portfolio allocation methods.

All functions return a dict {asset: weight} where weights sum to 1.0
(within floating-point tolerance). Use `allocate(capital, weights)` to
turn weights into pounds and share counts.
"""

from __future__ import annotations

import math
from dataclasses import dataclass
from typing import Dict, List, Optional


def equal_weight(assets: List[str]) -> Dict[str, float]:
    if not assets:
        raise ValueError("assets cannot be empty")
    w = 1.0 / len(assets)
    return {a: w for a in assets}


def _stdev(returns: List[float]) -> float:
    if len(returns) < 2:
        return 0.0
    mean = sum(returns) / len(returns)
    var = sum((r - mean) ** 2 for r in returns) / (len(returns) - 1)
    return math.sqrt(var)


def inverse_volatility(
    returns_by_asset: Dict[str, List[float]],
) -> Dict[str, float]:
    """Risk-parity-lite: weight each asset by 1 / its volatility.

    Lower-vol assets get a bigger slice so each contributes similar risk.
    """
    vols = {a: _stdev(r) for a, r in returns_by_asset.items()}
    inv = {a: (1.0 / v if v > 0 else 0.0) for a, v in vols.items()}
    total = sum(inv.values())
    if total == 0:
        return equal_weight(list(returns_by_asset.keys()))
    return {a: v / total for a, v in inv.items()}


def capped_kelly(
    edge: float,
    odds: float,
    cap: float = 0.25,
) -> float:
    """Kelly fraction with a hard cap.

    edge: estimated win probability minus loss probability for a binary bet,
        or expected return per trade for continuous bets.
    odds: payoff ratio (win amount / loss amount). 1.0 = symmetric.
    cap: maximum fraction of bankroll to stake regardless of Kelly's output.

    Full Kelly is mathematically optimal for long-run growth but assumes
    your edge estimate is correct. In practice it's almost always too
    aggressive — fractional Kelly (e.g. 25% of full Kelly) is standard.
    """
    if odds <= 0:
        return 0.0
    full = edge / odds if odds else 0.0
    fractional = 0.25 * full
    return max(0.0, min(cap, fractional))


@dataclass
class Position:
    asset: str
    weight: float
    pounds: float
    notes: str = ""


def allocate(
    capital: float,
    weights: Dict[str, float],
    min_position: float = 10.0,
) -> List[Position]:
    """Turn weights into actual £ positions.

    Drops positions smaller than `min_position` (avoids buying £0.30 of
    something — fees would eat it) and redistributes proportionally.
    """
    if capital <= 0:
        raise ValueError("capital must be positive")
    total = sum(weights.values())
    if total <= 0:
        raise ValueError("weights must sum to a positive number")
    norm = {a: w / total for a, w in weights.items()}
    pounds = {a: capital * w for a, w in norm.items()}
    kept = {a: p for a, p in pounds.items() if p >= min_position}
    if not kept:
        # Everything got pruned — fall back to single largest.
        biggest = max(pounds.items(), key=lambda kv: kv[1])
        kept = {biggest[0]: capital}
    scale = capital / sum(kept.values())
    kept = {a: p * scale for a, p in kept.items()}
    return [
        Position(asset=a, weight=p / capital, pounds=round(p, 2))
        for a, p in sorted(kept.items(), key=lambda kv: -kv[1])
    ]


def diversified_buckets() -> Dict[str, Dict[str, float]]:
    """A sensible default starter portfolio for a £1k retail account.

    These are *buckets*, not specific tickers. Pick low-cost ETFs that
    track each bucket — e.g. VWRP for global equity, IGLT for UK gilts,
    SGLN for gold. Crypto is included because the user mentioned 'trading'
    but kept small because volatility is brutal.

    Do your own research; nothing here is financial advice.
    """
    return {
        "conservative": {
            "global_equity_etf": 0.40,
            "gilts_or_bond_etf": 0.40,
            "gold_etf": 0.15,
            "cash": 0.05,
        },
        "balanced": {
            "global_equity_etf": 0.60,
            "gilts_or_bond_etf": 0.20,
            "gold_etf": 0.10,
            "crypto_btc": 0.05,
            "cash": 0.05,
        },
        "aggressive": {
            "global_equity_etf": 0.55,
            "small_cap_or_tech_etf": 0.20,
            "gold_etf": 0.10,
            "crypto_btc": 0.10,
            "cash": 0.05,
        },
    }
