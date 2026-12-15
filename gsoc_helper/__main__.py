import argparse
from datetime import date
from pathlib import Path

from .helper import days_until, hours_for_size, is_eligible, stipend_split, wall, weeks_for_size

PARTICIPANTS = Path(__file__).resolve().parent.parent / "participants"


def main():
    p = argparse.ArgumentParser(prog="gsoc_helper", description="GSoC helper: one small app, three levels.")
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("wall", help="show everyone who joined the workshop (Level 1)")
    d = sub.add_parser("days-until", help="days left until a date, like 2027-03-30")
    d.add_argument("date")
    s = sub.add_parser("stipend", help="split a stipend into the 2 payments")
    s.add_argument("total", type=float)
    e = sub.add_parser("eligible", help="check the age and open source experience rule")
    e.add_argument("age", type=int)
    e.add_argument("years", type=float)
    z = sub.add_parser("size", help="hours and weeks for small, medium or large")
    z.add_argument("name")
    a = p.parse_args()

    if a.cmd == "wall":
        names = wall(PARTICIPANTS)
        print(f"Joined ({len(names)}):")
        for n in names:
            print(" -", n)
    elif a.cmd == "days-until":
        y, m, dd = (int(x) for x in a.date.split("-"))
        print(days_until(date(y, m, dd)), "days left")
    elif a.cmd == "stipend":
        first, second = stipend_split(a.total)
        print(f"Midterm payment: {first}\nFinal payment:   {second}")
    elif a.cmd == "eligible":
        print("Eligible" if is_eligible(a.age, a.years) else "Not eligible")
    elif a.cmd == "size":
        print(f"{hours_for_size(a.name)} hours, {weeks_for_size(a.name)} weeks")


main()
