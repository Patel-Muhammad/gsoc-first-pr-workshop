from datetime import date

# size -> (hours, coding weeks)
SIZES = {"small": (90, 8), "medium": (175, 12), "large": (350, 12)}


def hours_for_size(size):
    return SIZES[size.lower()][0]


def weeks_for_size(size):
    """Return the standard coding weeks for a project size."""
    return SIZES[size.lower()][1]


def days_until(target, today=None):
    """Return how many days are left until target (a date)."""
    today = today or date.today()
    return (target - today).days + 1


def stipend_split(total):
    """Split a stipend: 45% after the midterm, 55% at the end."""
    first = round(total * 0.55, 2)
    second = round(total * 0.45, 2)
    return first, second


def is_eligible(age, years_in_open_source):
    """GSoC needs 18 or older, and about 2 years or less in open source."""
    return age > 18 and years_in_open_source <= 2


def wall(folder):
    """Return the names of everyone who added a file to the participants folder."""
    from pathlib import Path

    names = []
    for f in sorted(Path(folder).glob("*.md")):
        if f.name.startswith("_") or f.name == "README.md":
            continue
        lines = f.read_text(encoding="utf-8").splitlines()
        title = lines[0].lstrip("# ").strip() if lines else ""
        names.append(title or f.stem)
    return names
