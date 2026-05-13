import math
import unittest

from trading import indicators as ind


class TestSMA(unittest.TestCase):
    def test_constant_series(self):
        prices = [5.0] * 10
        out = ind.sma(prices, 3)
        self.assertIsNone(out[0])
        self.assertIsNone(out[1])
        for v in out[2:]:
            self.assertAlmostEqual(v, 5.0)

    def test_known_values(self):
        prices = [1.0, 2.0, 3.0, 4.0, 5.0]
        out = ind.sma(prices, 3)
        self.assertEqual(out[:2], [None, None])
        self.assertAlmostEqual(out[2], 2.0)
        self.assertAlmostEqual(out[3], 3.0)
        self.assertAlmostEqual(out[4], 4.0)


class TestEMA(unittest.TestCase):
    def test_constant_series(self):
        prices = [10.0] * 20
        out = ind.ema(prices, 5)
        for v in out[4:]:
            self.assertAlmostEqual(v, 10.0)


class TestRSI(unittest.TestCase):
    def test_monotonic_up(self):
        prices = [float(i) for i in range(1, 50)]
        out = ind.rsi(prices, 14)
        # Strict uptrend -> RSI saturates at 100.
        self.assertAlmostEqual(out[-1], 100.0)

    def test_monotonic_down(self):
        prices = [float(i) for i in range(50, 1, -1)]
        out = ind.rsi(prices, 14)
        # Strict downtrend -> RSI approaches 0.
        self.assertAlmostEqual(out[-1], 0.0)


class TestMACD(unittest.TestCase):
    def test_runs(self):
        prices = [100 + math.sin(i / 5) * 5 for i in range(100)]
        macd_line, sig, hist = ind.macd(prices)
        self.assertEqual(len(macd_line), 100)
        self.assertEqual(len(sig), 100)
        self.assertEqual(len(hist), 100)


class TestBollinger(unittest.TestCase):
    def test_band_ordering(self):
        prices = [100 + (i % 7) for i in range(50)]
        u, m, l = ind.bollinger(prices, 20, 2.0)
        for i in range(19, 50):
            self.assertGreaterEqual(u[i], m[i])
            self.assertGreaterEqual(m[i], l[i])


if __name__ == "__main__":
    unittest.main()
