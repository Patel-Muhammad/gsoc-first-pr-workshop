---
title: Bug: days_until is off by one
labels: level 3, bug, help wanted
---
`days_until(date(2027, 3, 16), today=date(2027, 3, 15))` should return 1, but it returns 2.
Run `python3 -m unittest tests.test_bug_hunt -v` to see it fail. Fix it in `gsoc_helper/helper.py`.
