---
title: Bug: the countdown shows one day too many
labels: level 2, bug, help wanted
---
## What is wrong
The "Proposals open in" card counts one day too many. Contributor applications open on 15 March 2027. On 15 December 2026 the card shows 91 days. It should show 90.

## Where to look
`daysUntil` in `lib/gsoc.js`.

## What it should look like
The number of days between today and the target date, with no extra day. Today until today is 0. Today until tomorrow is 1.

## How to check
1. Run `npm run test:bugs`. The tests `days until tomorrow is 1` and `days until today is 0` fail now. They should pass after your fix.
2. Run `node server.js` and refresh the page. The card shows the new number.

## Tip
Ask an AI tool to explain what the failing test expects. Then write the smallest fix yourself. Check your project's AI rules first.

## Before you start
Comment "I would like to work on this" and wait until a maintainer assigns the issue to you. In your pull request, write `Fixes #<this issue number>`.
