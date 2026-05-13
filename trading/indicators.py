"""Classical technical indicators.

Each function takes a list of floats (closing prices, etc.) and returns
a list of the same length, with None where the indicator is not yet
defined (e.g. before the lookback window fills).
"""

from __future__ import annotations

import math
from typing import List, Optional, Tuple

Series = List[Optional[float]]


def sma(prices: List[float], window: int) -> Series:
    out: Series = [None] * len(prices)
    if window <= 0:
        raise ValueError("window must be positive")
    s = 0.0
    for i, p in enumerate(prices):
        s += p
        if i >= window:
            s -= prices[i - window]
        if i >= window - 1:
            out[i] = s / window
    return out


def ema(prices: List[float], window: int) -> Series:
    out: Series = [None] * len(prices)
    if window <= 0:
        raise ValueError("window must be positive")
    k = 2.0 / (window + 1.0)
    prev: Optional[float] = None
    for i, p in enumerate(prices):
        if i < window - 1:
            continue
        if prev is None:
            prev = sum(prices[: window]) / window
            out[i] = prev
        else:
            prev = p * k + prev * (1.0 - k)
            out[i] = prev
    return out


def rsi(prices: List[float], window: int = 14) -> Series:
    """Wilder's RSI."""
    out: Series = [None] * len(prices)
    if len(prices) <= window:
        return out
    gains = 0.0
    losses = 0.0
    for i in range(1, window + 1):
        change = prices[i] - prices[i - 1]
        if change >= 0:
            gains += change
        else:
            losses -= change
    avg_gain = gains / window
    avg_loss = losses / window
    rs = avg_gain / avg_loss if avg_loss > 0 else math.inf
    out[window] = 100.0 - 100.0 / (1.0 + rs)
    for i in range(window + 1, len(prices)):
        change = prices[i] - prices[i - 1]
        gain = max(change, 0.0)
        loss = max(-change, 0.0)
        avg_gain = (avg_gain * (window - 1) + gain) / window
        avg_loss = (avg_loss * (window - 1) + loss) / window
        rs = avg_gain / avg_loss if avg_loss > 0 else math.inf
        out[i] = 100.0 - 100.0 / (1.0 + rs)
    return out


def macd(
    prices: List[float],
    fast: int = 12,
    slow: int = 26,
    signal: int = 9,
) -> Tuple[Series, Series, Series]:
    fast_ema = ema(prices, fast)
    slow_ema = ema(prices, slow)
    macd_line: Series = [
        (f - s) if (f is not None and s is not None) else None
        for f, s in zip(fast_ema, slow_ema)
    ]
    defined = [v for v in macd_line if v is not None]
    sig: Series = [None] * len(prices)
    if len(defined) >= signal:
        start = next(i for i, v in enumerate(macd_line) if v is not None)
        sig_ema = ema(defined, signal)
        for i, v in enumerate(sig_ema):
            sig[start + i] = v
    hist: Series = [
        (m - s) if (m is not None and s is not None) else None
        for m, s in zip(macd_line, sig)
    ]
    return macd_line, sig, hist


def bollinger(
    prices: List[float],
    window: int = 20,
    num_std: float = 2.0,
) -> Tuple[Series, Series, Series]:
    mid = sma(prices, window)
    upper: Series = [None] * len(prices)
    lower: Series = [None] * len(prices)
    for i in range(window - 1, len(prices)):
        window_slice = prices[i - window + 1 : i + 1]
        m = mid[i]
        if m is None:
            continue
        var = sum((x - m) ** 2 for x in window_slice) / window
        sd = math.sqrt(var)
        upper[i] = m + num_std * sd
        lower[i] = m - num_std * sd
    return upper, mid, lower


def atr(
    highs: List[float],
    lows: List[float],
    closes: List[float],
    window: int = 14,
) -> Series:
    """Average True Range — Wilder's smoothing."""
    n = len(closes)
    if not (len(highs) == len(lows) == n):
        raise ValueError("highs, lows, closes must be same length")
    out: Series = [None] * n
    if n <= window:
        return out
    trs: List[float] = []
    for i in range(1, n):
        tr = max(
            highs[i] - lows[i],
            abs(highs[i] - closes[i - 1]),
            abs(lows[i] - closes[i - 1]),
        )
        trs.append(tr)
    avg = sum(trs[:window]) / window
    out[window] = avg
    for i in range(window + 1, n):
        avg = (avg * (window - 1) + trs[i - 1]) / window
        out[i] = avg
    return out


def momentum(prices: List[float], window: int = 20) -> Series:
    """Simple rate of change over `window` periods."""
    out: Series = [None] * len(prices)
    for i in range(window, len(prices)):
        prev = prices[i - window]
        if prev == 0:
            continue
        out[i] = (prices[i] - prev) / prev
    return out
