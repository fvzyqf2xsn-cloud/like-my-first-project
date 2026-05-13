import unittest

from trading import data as dat
from trading import strategies as strat
from trading.backtest import backtest


class TestBacktest(unittest.TestCase):
    def test_flat_signals_no_loss(self):
        prices = [100.0, 110.0, 90.0, 100.0, 95.0]
        signals = [0] * len(prices)
        m = backtest(prices, signals, initial_capital=1000.0)
        self.assertAlmostEqual(m.final_equity, 1000.0)
        self.assertEqual(m.num_trades, 0)

    def test_buy_and_hold_tracks_price(self):
        prices = [100.0, 110.0, 121.0, 133.1]
        signals = [1, 1, 1, 1]
        m = backtest(prices, signals, initial_capital=1000.0, fee_bps=0.0)
        # Entry on bar 1 -> rides from 110 to 133.1.
        self.assertGreater(m.final_equity, 1100.0)

    def test_sma_strategy_runs(self):
        bars = dat.synthetic_bars(days=500, seed=7)
        s = strat.SMACrossover(fast=10, slow=30)
        sig = s.generate(bars.closes)
        m = backtest(bars.closes, sig, initial_capital=1000.0)
        self.assertEqual(len(sig), len(bars.closes))
        self.assertGreaterEqual(m.num_trades, 0)


if __name__ == "__main__":
    unittest.main()
