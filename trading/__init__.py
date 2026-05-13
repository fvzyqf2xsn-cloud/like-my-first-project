"""Honest trading toolkit: portfolio allocation, indicators, backtesting."""

from .indicators import sma, ema, rsi, macd, bollinger, atr, momentum
from .portfolio import (
    equal_weight,
    inverse_volatility,
    capped_kelly,
    allocate,
)
from .strategies import (
    SMACrossover,
    RSIReversion,
    MomentumBreakout,
    MACDTrend,
    BollingerMeanReversion,
)
from .backtest import backtest, Metrics

__all__ = [
    "sma", "ema", "rsi", "macd", "bollinger", "atr", "momentum",
    "equal_weight", "inverse_volatility", "capped_kelly", "allocate",
    "SMACrossover", "RSIReversion", "MomentumBreakout",
    "MACDTrend", "BollingerMeanReversion",
    "backtest", "Metrics",
]
