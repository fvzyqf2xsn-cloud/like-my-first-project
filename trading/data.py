"""Data loading + a synthetic price generator so the demo runs offline."""

from __future__ import annotations

import csv
import math
import random
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional


@dataclass
class Bars:
    dates: List[str]
    opens: List[float]
    highs: List[float]
    lows: List[float]
    closes: List[float]
    volumes: List[float]

    def __len__(self) -> int:
        return len(self.closes)


def load_csv(path: str | Path) -> Bars:
    """Load OHLCV CSV. Expected headers: date,open,high,low,close,volume.

    Volume is optional; missing columns are zero-filled.
    """
    p = Path(path)
    with p.open() as f:
        reader = csv.DictReader(f)
        rows = list(reader)
    if not rows:
        raise ValueError(f"no rows in {p}")
    headers = {h.lower(): h for h in rows[0].keys()}

    def col(name: str, default: float = 0.0) -> List[float]:
        key = headers.get(name)
        if key is None:
            return [default] * len(rows)
        out: List[float] = []
        for r in rows:
            v = r[key]
            out.append(float(v) if v not in ("", None) else default)
        return out

    date_key = headers.get("date") or headers.get("timestamp") or list(rows[0].keys())[0]
    return Bars(
        dates=[r[date_key] for r in rows],
        opens=col("open"),
        highs=col("high"),
        lows=col("low"),
        closes=col("close"),
        volumes=col("volume"),
    )


def synthetic_bars(
    days: int = 750,
    start_price: float = 100.0,
    drift: float = 0.08,
    volatility: float = 0.20,
    seed: Optional[int] = 42,
) -> Bars:
    """Geometric Brownian motion bars. Daily.

    drift, volatility are annualised. Default ~8% drift, 20% vol is
    representative of a broad-market equity index.
    """
    rng = random.Random(seed)
    dt = 1.0 / 252.0
    closes: List[float] = [start_price]
    highs: List[float] = [start_price]
    lows: List[float] = [start_price]
    opens: List[float] = [start_price]
    for _ in range(days - 1):
        z = rng.gauss(0.0, 1.0)
        ret = (drift - 0.5 * volatility ** 2) * dt + volatility * math.sqrt(dt) * z
        prev = closes[-1]
        new_close = prev * math.exp(ret)
        intraday_range = abs(rng.gauss(0.0, volatility * math.sqrt(dt))) * prev
        opens.append(prev)
        closes.append(new_close)
        highs.append(max(prev, new_close) + intraday_range * 0.5)
        lows.append(min(prev, new_close) - intraday_range * 0.5)
    dates = [f"day_{i:04d}" for i in range(days)]
    return Bars(
        dates=dates,
        opens=opens,
        highs=highs,
        lows=lows,
        closes=closes,
        volumes=[0.0] * days,
    )


def write_csv(bars: Bars, path: str | Path) -> None:
    p = Path(path)
    with p.open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["date", "open", "high", "low", "close", "volume"])
        for i in range(len(bars)):
            w.writerow([
                bars.dates[i],
                f"{bars.opens[i]:.4f}",
                f"{bars.highs[i]:.4f}",
                f"{bars.lows[i]:.4f}",
                f"{bars.closes[i]:.4f}",
                f"{bars.volumes[i]:.0f}",
            ])


def daily_returns(closes: List[float]) -> List[float]:
    return [
        (closes[i] / closes[i - 1]) - 1.0
        for i in range(1, len(closes))
        if closes[i - 1] > 0
    ]


def build_universe(seed: int = 42) -> Dict[str, Bars]:
    """A small synthetic 'universe' so `plan` has real return series.

    Different drift/vol per asset class to mimic stylised behaviour.
    """
    profiles = {
        "global_equity_etf":     dict(drift=0.08,  volatility=0.18, start_price=100),
        "gilts_or_bond_etf":     dict(drift=0.02,  volatility=0.06, start_price=100),
        "gold_etf":              dict(drift=0.04,  volatility=0.15, start_price=100),
        "small_cap_or_tech_etf": dict(drift=0.10,  volatility=0.28, start_price=100),
        "crypto_btc":            dict(drift=0.20,  volatility=0.70, start_price=100),
        "cash":                  dict(drift=0.04,  volatility=0.001, start_price=100),
    }
    return {
        name: synthetic_bars(seed=seed + i, **kwargs)
        for i, (name, kwargs) in enumerate(profiles.items())
    }
