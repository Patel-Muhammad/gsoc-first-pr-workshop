import unittest
from pathlib import Path
from gsoc_helper.helper import hours_for_size, weeks_for_size, wall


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

    def test_wall_lists_participants_and_skips_template(self):
        names = wall(Path(__file__).resolve().parent.parent / "participants")
        self.assertIn("Patel-Muhammad", names)
        self.assertNotIn("Your GitHub name", names)


if __name__ == "__main__":
    unittest.main()
