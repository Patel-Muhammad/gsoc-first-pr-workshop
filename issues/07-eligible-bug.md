---
title: Bug: an 18 year old is told "Not eligible yet"
labels: level 2, bug, help wanted
---
## What is wrong
GSoC accepts people who are 18 or older. In the "Can I join?" card, age 18 with 0 years in open source shows "Not eligible yet". It should show "You can join GSoC."

## Where to look
`isEligible` in `lib/gsoc.js`.

## What it should look like
18 is eligible. 17 is still not eligible. More than 2 years in open source is still not a beginner.

## How to check
1. Run `npm run test:bugs`. The test `18 years old is eligible` fails now. It should pass after your fix. Do not break `17 years old is not eligible`.
2. Run `node server.js`, set age to 18 and refresh.

## Tip
Ask an AI tool to explain what the failing test expects. Then write the smallest fix yourself.

## Before you start
Comment "I would like to work on this" and wait until a maintainer assigns the issue to you. In your pull request, write `Fixes #<this issue number>`.
