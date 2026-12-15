---
title: Bug: the stipend calculator pays in the wrong order
labels: level 2, bug, help wanted
---
## What is wrong
Google pays 45% after the midterm and 55% at the end. The calculator shows the opposite. With 3000 USD it shows 1650 at midterm and 1350 at the end. It should show 1350, then 1650.

## Where to look
`stipendSplit` in `lib/gsoc.js`.

## What it should look like
Midterm bar and amount are 45% of the total. Final bar and amount are 55%.

## How to check
1. Run `npm run test:bugs`. The test `stipend: 45% at midterm, 55% at the end` fails now. It should pass after your fix.
2. Run `node server.js` and refresh the page. The bars change.

## Tip
Ask an AI tool to explain what the failing test expects. Then write the smallest fix yourself.

## Before you start
Comment "I would like to work on this" and wait until a maintainer assigns the issue to you. In your pull request, write `Fixes #<this issue number>`.
