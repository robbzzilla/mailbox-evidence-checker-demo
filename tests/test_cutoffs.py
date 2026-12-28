"""Run from the repository root with python -B -m unittest discover -s tests."""

import unittest
from datetime import datetime, timedelta, timezone

from prepare_folder_counts import cutoff


class CutoffTests(unittest.TestCase):
    def test_original_text_is_preserved(self):
        self.assertIsNone(cutoff("unknown"))
        for text in (
            "2026-11-11T18:00:00Z",
            "2026-11-11T18:00:00.123456000+00:00",
            "2026-11-11 18:00:00,125000Z",
            "2026-11-11T12:00:00-0600",
            "20261111T120000-06",
            "2026-W46-3T12:00-06:00",
            "2026-11-11T12:00:01-05:59:59",
            "2026-11-11T18:00:01.250000+00:00:01.25",
        ):
            with self.subTest(text=text):
                self.assertEqual(cutoff(text), text)

    def test_never_repair_an_offset(self):
        for zone in (
            "+00:60", "-0060", "+01:00:60", "-010060", "+24:00",
            "+00:00:00.5", "-000000,000001", "+01:30.5", "+00:00:01.0000001",
        ):
            with self.subTest(zone=zone), self.assertRaises(ValueError):
                cutoff("2026-11-11T18:00:00" + zone)

    def test_incomplete_or_lossy(self):
        for text in (
            "", "2026-11-11", "2026-02-29T18:00:00Z", "2026-11-11T18:00:00",
            "2026-11-11T24:00:00Z", "2026-11-11T18:00.5Z",
            "2026-11-11T18:00:00.123456001Z", "2026-11-11T18:00:00,0000001-06:00",
            "2026-11-11T18:00:00Z ", "2026-11-11T18:00:00Z\n", 0, False, None,
        ):
            with self.subTest(text=text), self.assertRaises(ValueError):
                cutoff(text)

    def test_midnight_and_non_hour_offsets(self):
        point = datetime(2026, 1, 1, 0, 0, 0, 1, timezone.utc)
        for minutes in (-720, -345, -210, 0, 330, 345, 525, 840):
            text = point.astimezone(timezone(timedelta(minutes=minutes))).isoformat()
            with self.subTest(minutes=minutes):
                self.assertEqual(datetime.fromisoformat(cutoff(text)), point)
