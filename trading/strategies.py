"""Strategy implementations: indicators -> signal (-1, 0, +1).

Signals:
    +1: be long
     0: flat (no position)
    -1: be short

Each strategy exposes `.generate(prices)` returning a list of signals
the same length as `prices`, with 0 wherever the indicator isn't ready.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import List

from . import indicators as ind


@dataclass
class SMACrossover:
    """Classic trend-follower. Long when fast SMA > slow SMA."""

    fast: int = 10
    slow: int = 30
    allow_short: bool = False

    def generate(self, prices: List[float]) -> List[int]:
        fast = ind.sma(prices, self.fast)
        slow = ind.sma(prices, self.slow)
        out: List[int] = []
        for f, s in zip(fast, slow):
            if f is None or s is None:
                out.append(0)
            elif f > s:
                out.append(1)
            elif f < s and self.allow_short:
                out.append(-1)
            else:
                out.append(0)
        return out


@dataclass
class RSIReversion:
    """Mean-reversion: buy oversold, sell overbought."""

    window: int = 14
    oversold: float = 30.0
    overbought: float = 70.0

    def generate(self, prices: List[float]) -> List[int]:
        r = ind.rsi(prices, self.window)
        out: List[int] = []
        in_position = False
        for v in r:
            if v is None:
                out.append(0)
                continue
            if not in_position and v < self.oversold:
                in_position = True
            elif in_position and v > self.overbought:
                in_position = False
            out.append(1 if in_position else 0)
        return out


@dataclass
class MomentumBreakout:
    """Long when N-period return exceeds threshold."""

    window: int = 20
    threshold: float = 0.05

    def generate(self, prices: List[float]) -> List[int]:
        m = ind.momentum(prices, self.window)
        return [1 if (v is not None and v > self.threshold) else 0 for v in m]


@dataclass
class MACDTrend:
    """Long when MACD line above signal line."""

    fast: int = 12
    slow: int = 26
    signal: int = 9

    def generate(self, prices: List[float]) -> List[int]:
        macd_line, sig, _ = ind.macd(prices, self.fast, self.slow, self.signal)
        out: List[int] = []
        for m, s in zip(macd_line, sig):
            if m is None or s is None:
                out.append(0)
            else:
                out.append(1 if m > s else 0)
        return out


@dataclass
class BollingerMeanReversion:
    """Long when price closes below lower band, exit on touch of middle."""

    window: int = 20
    num_std: float = 2.0

    def generate(self, prices: List[float]) -> List[int]:
        upper, mid, lower = ind.bollinger(prices, self.window, self.num_std)
        out: List[int] = []
        in_position = False
        for p, u, m, l in zip(prices, upper, mid, lower):
            if l is None or m is None:
                out.append(0)
                continue
            if not in_position and p < l:
                in_position = True
            elif in_position and p >= m:
                in_position = False
            out.append(1 if in_position else 0)
        return out


def ensemble_vote(prices: List[float], strategies: list) -> List[int]:
    """Majority vote across strategies. Reduces over-fitting to any single signal."""
    if not strategies:
        return [0] * len(prices)
    signals = [s.generate(prices) for s in strategies]
    out: List[int] = []
    for i in range(len(prices)):
        votes = sum(sig[i] for sig in signals)
        threshold = len(strategies) / 2.0
        if votes > threshold:
            out.append(1)
        elif votes < -threshold:
            out.append(-1)
        else:
            out.append(0)
    return out
