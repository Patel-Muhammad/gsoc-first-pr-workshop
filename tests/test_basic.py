import unittest
from gsoc_helper.helper import hours_for_size, weeks_for_size


class BasicTests(unittest.TestCase):
    def test_hours_small(self):
        self.assertEqual(hours_for_size("small"), 90)

    def test_weeks_medium(self):
        self.assertEqual(weeks_for_size("medium"), 12)

    def test_size_is_not_case_sensitive(self):
        self.assertEqual(weeks_for_size("SMALL"), 8)

    def test_unknown_size_raises(self):
        with self.assertRaises(KeyError):
            hours_for_size("huge")


if __name__ == "__main__":
    unittest.main()
