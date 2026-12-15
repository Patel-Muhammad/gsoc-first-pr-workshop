---
title: Bug: an 18 year old is not marked eligible
labels: level 3, bug, help wanted
---
GSoC accepts people who are 18 or older. `is_eligible(18, 0)` should be `True`. Fix it, and make sure `is_eligible(17, 0)` stays `False`.
