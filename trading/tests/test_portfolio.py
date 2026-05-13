import unittest

from trading import portfolio as pf


class TestEqualWeight(unittest.TestCase):
    def test_sums_to_one(self):
        w = pf.equal_weight(["a", "b", "c", "d"])
        self.assertAlmostEqual(sum(w.values()), 1.0)
        for v in w.values():
            self.assertAlmostEqual(v, 0.25)

    def test_empty_raises(self):
        with self.assertRaises(ValueError):
            pf.equal_weight([])


class TestInverseVol(unittest.TestCase):
    def test_low_vol_gets_more(self):
        returns = {
            "stable": [0.001, -0.001, 0.001, -0.001, 0.001],
            "wild":   [0.10, -0.10, 0.08, -0.08, 0.09],
        }
        w = pf.inverse_volatility(returns)
        self.assertGreater(w["stable"], w["wild"])
        self.assertAlmostEqual(w["stable"] + w["wild"], 1.0)


class TestCappedKelly(unittest.TestCase):
    def test_respects_cap(self):
        # Huge edge would suggest huge bet; cap kicks in.
        self.assertLessEqual(pf.capped_kelly(0.5, 1.0, cap=0.25), 0.25)

    def test_no_edge_is_zero(self):
        self.assertEqual(pf.capped_kelly(0.0, 1.0), 0.0)

    def test_negative_edge_is_zero(self):
        self.assertEqual(pf.capped_kelly(-0.1, 1.0), 0.0)


class TestAllocate(unittest.TestCase):
    def test_pounds_match_capital(self):
        weights = {"A": 0.5, "B": 0.3, "C": 0.2}
        positions = pf.allocate(1000.0, weights, min_position=10.0)
        total = sum(p.pounds for p in positions)
        self.assertAlmostEqual(total, 1000.0, places=2)

    def test_drops_tiny_positions(self):
        # 1% of £100 = £1, below min_position.
        weights = {"A": 0.99, "B": 0.01}
        positions = pf.allocate(100.0, weights, min_position=10.0)
        names = {p.asset for p in positions}
        self.assertIn("A", names)
        self.assertNotIn("B", names)


if __name__ == "__main__":
    unittest.main()
