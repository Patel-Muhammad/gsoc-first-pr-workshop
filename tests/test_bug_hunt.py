"""These tests fail on purpose. Find the bugs in gsoc_helper/helper.py and fix them."""
import unittest
from datetime import date
from gsoc_helper.helper import days_until, stipend_split, is_eligible


class BugHuntTests(unittest.TestCase):
    def test_days_until_next_day(self):
        self.assertEqual(days_until(date(2027, 3, 16), today=date(2027, 3, 15)), 1)

    def test_days_until_same_day(self):
        self.assertEqual(days_until(date(2027, 3, 15), today=date(2027, 3, 15)), 0)

    def test_stipend_split_is_45_then_55(self):
        self.assertEqual(stipend_split(3000), (1350.0, 1650.0))

    def test_age_18_is_eligible(self):
        self.assertTrue(is_eligible(18, 0))

    def test_age_17_is_not_eligible(self):
        self.assertFalse(is_eligible(17, 0))

    def test_three_years_is_not_a_beginner(self):
        self.assertFalse(is_eligible(25, 3))


if __name__ == "__main__":
    unittest.main()
