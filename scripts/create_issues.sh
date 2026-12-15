#!/usr/bin/env bash
# Run once after the repo is published. Needs the GitHub CLI (gh) and a signed-in maintainer.
set -euo pipefail
cd "$(dirname "$0")/../issues"
for f in *.md; do
  title=$(sed -n 's/^title: //p' "$f")
  labels=$(sed -n 's/^labels: //p' "$f")
  body=$(awk 'c>=2{print} /^---$/{c++}' "$f")
  args=()
  IFS=',' read -ra L <<< "$labels"
  for l in "${L[@]}"; do l=$(echo "$l" | xargs); gh label create "$l" --force >/dev/null 2>&1 || true; args+=(--label "$l"); done
  gh issue create --title "$title" --body "$body" "${args[@]}"
done
