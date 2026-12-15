"""CI check: every changed file in participants/ must be named NAME.md and start with a title."""
import subprocess
import sys

base = sys.argv[1] if len(sys.argv) > 1 else "origin/main"
out = subprocess.run(["git", "diff", "--name-only", f"{base}...HEAD"],
                     capture_output=True, text=True, check=True).stdout.split()
bad = []
for path in out:
    if not path.startswith("participants/") or path.endswith("README.md") or path.endswith("_TEMPLATE.md"):
        continue
    if not path.endswith(".md") or path.count("/") != 1:
        bad.append(f"{path}: use participants/YOUR-GITHUB-NAME.md")
        continue
    try:
        first = open(path, encoding="utf-8").readline()
    except FileNotFoundError:
        continue
    if not first.startswith("# "):
        bad.append(f"{path}: first line must be a title that starts with '# '")
if bad:
    print("\n".join(bad))
    sys.exit(1)
print("Participant files look good.")
